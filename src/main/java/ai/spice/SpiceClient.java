/*
Copyright 2024 The Spice.ai OSS Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

package ai.spice;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.math.RoundingMode;
import java.net.ConnectException;
import java.net.URI;
import java.net.URISyntaxException;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.io.ByteArrayOutputStream;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.atomic.AtomicInteger;

import org.apache.arrow.flight.Action;
import org.apache.arrow.flight.CallOption;
import org.apache.arrow.flight.CallOptions;
import org.apache.arrow.flight.CallStatus;
import org.apache.arrow.flight.FlightClient;
import org.apache.arrow.flight.FlightClientMiddleware;
import org.apache.arrow.flight.FlightEndpoint;
import org.apache.arrow.flight.FlightGrpcUtils;
import org.apache.arrow.flight.FlightInfo;
import org.apache.arrow.flight.FlightRuntimeException;
import org.apache.arrow.flight.FlightStatusCode;
import org.apache.arrow.flight.FlightStream;
import org.apache.arrow.flight.Result;
import org.apache.arrow.flight.Ticket;
import org.apache.arrow.flight.auth2.BasicAuthCredentialWriter;
import org.apache.arrow.flight.auth2.ClientBearerHeaderHandler;
import org.apache.arrow.flight.auth2.ClientIncomingAuthHeaderMiddleware;
import org.apache.arrow.flight.grpc.CredentialCallOption;

import io.grpc.ManagedChannel;
import io.grpc.netty.GrpcSslContexts;
import io.grpc.netty.NettyChannelBuilder;
import org.apache.arrow.memory.BufferAllocator;
import org.apache.arrow.memory.RootAllocator;
import org.apache.arrow.vector.BigIntVector;
import org.apache.arrow.vector.BitVector;
import org.apache.arrow.vector.DateDayVector;
import org.apache.arrow.vector.DateMilliVector;
import org.apache.arrow.vector.Decimal256Vector;
import org.apache.arrow.vector.DecimalVector;
import org.apache.arrow.vector.DurationVector;
import org.apache.arrow.vector.FieldVector;
import org.apache.arrow.vector.FixedSizeBinaryVector;
import org.apache.arrow.vector.Float2Vector;
import org.apache.arrow.vector.Float4Vector;
import org.apache.arrow.vector.Float8Vector;
import org.apache.arrow.vector.IntVector;
import org.apache.arrow.vector.LargeVarBinaryVector;
import org.apache.arrow.vector.LargeVarCharVector;
import org.apache.arrow.vector.SmallIntVector;
import org.apache.arrow.vector.TimeMicroVector;
import org.apache.arrow.vector.TimeMilliVector;
import org.apache.arrow.vector.TimeNanoVector;
import org.apache.arrow.vector.TimeSecVector;
import org.apache.arrow.vector.TimeStampMicroTZVector;
import org.apache.arrow.vector.TimeStampMicroVector;
import org.apache.arrow.vector.TimeStampMilliTZVector;
import org.apache.arrow.vector.TimeStampMilliVector;
import org.apache.arrow.vector.TimeStampNanoTZVector;
import org.apache.arrow.vector.TimeStampNanoVector;
import org.apache.arrow.vector.TimeStampSecTZVector;
import org.apache.arrow.vector.TimeStampSecVector;
import org.apache.arrow.vector.TimeStampVector;
import org.apache.arrow.vector.TinyIntVector;
import org.apache.arrow.vector.UInt1Vector;
import org.apache.arrow.vector.UInt2Vector;
import org.apache.arrow.vector.UInt4Vector;
import org.apache.arrow.vector.UInt8Vector;
import org.apache.arrow.vector.VarBinaryVector;
import org.apache.arrow.vector.VarCharVector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.ipc.ArrowReader;
import org.apache.arrow.vector.types.DateUnit;
import org.apache.arrow.vector.types.FloatingPointPrecision;
import org.apache.arrow.vector.types.TimeUnit;
import org.apache.arrow.vector.types.pojo.ArrowType;
import org.apache.arrow.vector.types.pojo.Field;
import org.apache.arrow.vector.types.pojo.FieldType;
import org.apache.arrow.vector.types.pojo.Schema;

import com.github.rholder.retry.RetryException;
import com.github.rholder.retry.Retryer;
import com.github.rholder.retry.RetryerBuilder;
import com.github.rholder.retry.StopStrategies;
import com.github.rholder.retry.WaitStrategies;
import com.google.common.base.Strings;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParseException;
import com.google.gson.JsonParser;
import com.google.gson.JsonSyntaxException;

import org.apache.arrow.flight.sql.FlightSqlClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Client to execute SQL queries against Spice.ai Cloud and Spice.ai OSS.
 * Supports both regular queries and parameterized queries using Arrow Flight
 * SQL prepared statements.
 */
public class SpiceClient implements AutoCloseable {

    private static final Logger logger = LoggerFactory.getLogger(SpiceClient.class);

    private static final long BYTES_PER_MB = 1024L * 1024L;

    // Cached Gson instance for JSON serialization (thread-safe)
    private static final Gson GSON = new GsonBuilder()
            .setObjectToNumberStrategy(JsonNumbers.EXACT_INTEGERS)
            .create();

    // Cap for large dataset results and metadata (~2 GiB, max safe signed-int value)
    private static final int MAX_INBOUND_MESSAGE_SIZE = Integer.MAX_VALUE;
    private static final int MAX_INBOUND_METADATA_SIZE = Integer.MAX_VALUE;

    private static final String SUPPORTED_FLIGHT_SCHEMES =
            "use https or grpc+tls for TLS, or http, grpc or grpc+tcp for plaintext";

    /** Default number of gRPC channels (HTTP/2 connections) per client. */
    static final int DEFAULT_CHANNEL_COUNT = 1;
    /** Default maximum number of idle prepared statements kept for reuse. */
    static final int DEFAULT_STATEMENT_CACHE_SIZE = 64;

    // Flight DoAction action types for async queries, served by the Spice
    // runtime when running in distributed/scheduler mode.
    private static final String ACTION_SUBMIT_ASYNC_QUERY = "SubmitAsyncQuery";
    private static final String ACTION_GET_ASYNC_QUERY_STATUS = "GetAsyncQueryStatus";
    private static final String ACTION_GET_ASYNC_QUERY_RESULT = "GetAsyncQueryResult";
    private static final String ACTION_CANCEL_ASYNC_QUERY = "CancelAsyncQuery";

    // Retry backoff: exponential (multiplier * 2^attempt) capped at a maximum,
    // plus a random jitter so a fleet of clients does not retry in lockstep.
    // First waits are ~250ms, 500ms, 1s, ... capped at 10s.
    private static final long RETRY_BACKOFF_MULTIPLIER_MS = 125;
    private static final long RETRY_BACKOFF_MAX_MS = 10_000;
    private static final long RETRY_JITTER_MAX_MS = 250;

    private static final Duration HTTP_CONNECT_TIMEOUT = Duration.ofSeconds(15);
    private static final Duration HTTP_REQUEST_TIMEOUT = Duration.ofSeconds(60);

    // HTTP/2 keep-alive tuning for dead/unresponsive-peer detection.
    // Package-visible so resilience tests derive their detection windows
    // from the real values instead of restating them.
    static final long KEEPALIVE_TIME_SECONDS = 30;
    static final long KEEPALIVE_TIMEOUT_SECONDS = 10;

    // Pre-computed parameter field names to avoid string concatenation in hot path
    private static final String[] PARAM_NAMES = new String[64];
    static {
        for (int i = 0; i < PARAM_NAMES.length; i++) {
            PARAM_NAMES[i] = "$" + (i + 1);
        }
    }

    private final String appId;
    private final String apiKey;
    private final String userAgent;
    private final URI flightAddress;
    private final URI httpAddress;
    private final int maxRetries;
    private final int channelCount;
    private final Duration queryTimeout;
    private final String tlsClientCertFile;
    private final String tlsClientKeyFile;
    private final String tlsRootCertFile;
    private final BufferAllocator allocator;
    private final PreparedStatementCache statementCache;
    private final AtomicInteger channelSelector = new AtomicInteger();

    /**
     * The active connection generation. Volatile so the query hot path can
     * snapshot it without locking; rebuilt under the client monitor by
     * {@link #reset()}, lazy rebuild, and UNAUTHENTICATED recovery.
     */
    private volatile FlightChannel[] channels;

    /**
     * Channels replaced by {@link #reset()} or an auth rebuild whose transport
     * has been gracefully shut down but whose Flight client (and buffer
     * allocator) cannot be closed yet because RPCs or result streams may still
     * be in flight on them. Swept once the transport reports terminated.
     * Guarded by the client monitor.
     */
    private final List<FlightChannel> retiredChannels = new ArrayList<>();
    private volatile boolean closed = false;

    // HttpClient for refresh operations, created lazily on first use so clients
    // that never call refreshDataset() don't pay for its selector thread.
    private volatile HttpClient httpClient;

    // Cached retryers (immutable, thread-safe)
    private Retryer<FlightStream> flightRetryer;
    private Retryer<ArrowReader> readerRetryer;

    /**
     * Returns a new instance of SpiceClientBuilder
     *
     * @return A new SpiceClientBuilder instance
     * @throws URISyntaxException if there is an error in constructing the URI
     */
    public static SpiceClientBuilder builder() throws URISyntaxException {
        return new SpiceClientBuilder();
    }

    /**
     * Constructs a new SpiceClient instance with the specified parameters
     *
     * @param appId         the application ID used to identify the client
     *                      application
     * @param apiKey        the API key used for authentication with Spice.ai
     *                      services
     * @param flightAddress the URI of the flight address for connecting to
     *                      Spice.ai
     *                      services
     * @param httpAddress   the URI of the Spice.ai runtime HTTP address
     *
     * @param maxRetries    the maximum number of connection retries for the
     *                      client
     * @param userAgent     the user agent string
     * @param memoryLimitMB the memory limit in megabytes for the Arrow
     *                      RootAllocator
     */
    public SpiceClient(String appId, String apiKey, URI flightAddress, URI httpAddress, int maxRetries,
            String userAgent, long memoryLimitMB) {
        this(appId, apiKey, flightAddress, httpAddress, maxRetries, userAgent, memoryLimitMB, null, null);
    }

    public SpiceClient(String appId, String apiKey, URI flightAddress, URI httpAddress, int maxRetries,
            String userAgent, long memoryLimitMB, String tlsClientCertFile, String tlsClientKeyFile) {
        this(appId, apiKey, flightAddress, httpAddress, maxRetries, userAgent, memoryLimitMB, tlsClientCertFile,
                tlsClientKeyFile, null);
    }

    public SpiceClient(String appId, String apiKey, URI flightAddress, URI httpAddress, int maxRetries,
            String userAgent, long memoryLimitMB, String tlsClientCertFile, String tlsClientKeyFile,
            String tlsRootCertFile) {
        this(appId, apiKey, flightAddress, httpAddress, maxRetries, userAgent, memoryLimitMB, tlsClientCertFile,
                tlsClientKeyFile, tlsRootCertFile, DEFAULT_CHANNEL_COUNT, null, DEFAULT_STATEMENT_CACHE_SIZE);
    }

    /**
     * Rejects a custom user agent holding a character that cannot be sent in a
     * header: anything but printable ASCII characters and spaces. A null or
     * empty value means no custom user agent.
     *
     * @throws IllegalArgumentException if userAgent holds such a character
     */
    static void checkUserAgent(String userAgent) {
        if (userAgent == null) {
            return;
        }
        for (int i = 0; i < userAgent.length(); i++) {
            char c = userAgent.charAt(i);
            if (c < ' ' || c > '~') {
                throw new IllegalArgumentException(String.format(
                        "userAgent contains a character that cannot be sent in a header (U+%04X at index %d). "
                                + "Use printable ASCII characters and spaces only.",
                        (int) c, i));
            }
        }
    }

    SpiceClient(String appId, String apiKey, URI flightAddress, URI httpAddress, int maxRetries,
            String userAgent, long memoryLimitMB, String tlsClientCertFile, String tlsClientKeyFile,
            String tlsRootCertFile, int channelCount, Duration queryTimeout, int statementCacheSize) {
        this.appId = appId;
        this.apiKey = apiKey;
        this.maxRetries = maxRetries;
        this.httpAddress = httpAddress;
        checkUserAgent(userAgent);
        this.userAgent = userAgent;
        this.tlsClientCertFile = tlsClientCertFile;
        this.tlsClientKeyFile = tlsClientKeyFile;
        this.tlsRootCertFile = tlsRootCertFile;
        this.channelCount = channelCount;
        this.queryTimeout = queryTimeout;
        this.statementCache = new PreparedStatementCache(statementCacheSize);

        // Arrow Flight requires URI to be grpc protocol; http/https are accepted for
        // convenience. Unsupported schemes are rejected rather than dialled in plaintext.
        this.flightAddress = normalizeFlightAddress(flightAddress);

        // Convert megabytes to bytes for RootAllocator:
        // https://arrow.apache.org/java/main/reference/org.apache.arrow.memory.core/org/apache/arrow/memory/RootAllocator.html
        long memoryLimitBytes = (memoryLimitMB > Long.MAX_VALUE / BYTES_PER_MB)
                ? Long.MAX_VALUE
                : memoryLimitMB * BYTES_PER_MB;
        this.allocator = new RootAllocator(memoryLimitBytes);

        try {
            // Build the Flight channels (gRPC channel + auth handshake each)
            buildFlightChannels();

            // Initialize cached retryers (immutable, built once)
            initRetryers();
        } catch (RuntimeException | Error e) {
            try {
                this.allocator.close();
            } catch (Exception closeEx) {
                e.addSuppressed(closeEx);
            }
            throw e;
        }

        logger.debug("SpiceClient initialized - flightAddress={}, appId={}, channels={}",
                this.flightAddress, this.appId, this.channelCount);
    }

    /**
     * A single gRPC connection to the Flight endpoint together with its
     * per-connection auth token and pre-computed call options.
     */
    private static final class FlightChannel {
        /** The underlying transport, retained for graceful retirement. */
        final ManagedChannel grpcChannel;
        final FlightSqlClient client;
        /**
         * The same connection's raw Flight client, used for RPCs FlightSqlClient
         * does not expose — currently only {@code DoAction} for async queries.
         * Closing {@link #client} closes this too; do not close it separately.
         */
        final FlightClient rawClient;
        /** Options for control-plane RPCs (GetFlightInfo, prepare, DoPut): auth + optional timeout. */
        final CallOption[] callOptions;
        /** Options for DoGet streams: auth only — a deadline would kill long-running result streams. */
        final CallOption[] streamOptions;

        FlightChannel(ManagedChannel grpcChannel, FlightSqlClient client, FlightClient rawClient,
                CallOption[] callOptions, CallOption[] streamOptions) {
            this.grpcChannel = grpcChannel;
            this.client = client;
            this.rawClient = rawClient;
            this.callOptions = callOptions;
            this.streamOptions = streamOptions;
        }
    }

    /**
     * A server-side prepared statement bound to the channel that created it and
     * tagged with the connection generation it belongs to.
     */
    private static final class CachedStatement {
        final FlightSqlClient.PreparedStatement statement;
        final FlightChannel channel;
        final Object generation;

        CachedStatement(FlightSqlClient.PreparedStatement statement, FlightChannel channel, Object generation) {
            this.statement = statement;
            this.channel = channel;
            this.generation = generation;
        }
    }

    /**
     * Bounded cache of idle prepared statements keyed by SQL text. Reusing a
     * prepared statement saves the CreatePreparedStatement and
     * ClosePreparedStatement round trips on every repeated query.
     *
     * <p>All methods are cheap map operations under the cache monitor — no RPC
     * is ever performed while holding the lock. Statements from a previous
     * connection generation are rejected on {@link #give} and drained by
     * {@link #swapGeneration} when the transport is rebuilt.</p>
     */
    private static final class PreparedStatementCache {
        private final int maxIdleStatements;
        private final HashMap<String, ArrayDeque<CachedStatement>> idleBySql = new HashMap<>();
        private int idleCount;
        private Object generation;

        PreparedStatementCache(int maxIdleStatements) {
            this.maxIdleStatements = maxIdleStatements;
        }

        synchronized CachedStatement borrow(String sql) {
            ArrayDeque<CachedStatement> deque = idleBySql.get(sql);
            if (deque == null) {
                return null;
            }
            CachedStatement statement = deque.poll();
            if (statement != null) {
                idleCount--;
                if (deque.isEmpty()) {
                    idleBySql.remove(sql);
                }
            }
            return statement;
        }

        /**
         * Offers a statement back for reuse. Returns false when the statement
         * must be closed by the caller instead (cache full, disabled, or the
         * statement belongs to a previous connection generation).
         */
        synchronized boolean give(String sql, CachedStatement statement) {
            if (statement.generation != generation || idleCount >= maxIdleStatements) {
                return false;
            }
            idleBySql.computeIfAbsent(sql, k -> new ArrayDeque<>(2)).push(statement);
            idleCount++;
            return true;
        }

        /**
         * Starts a new connection generation, returning all drained statements
         * for the caller to close outside the lock.
         */
        synchronized List<CachedStatement> swapGeneration(Object newGeneration) {
            this.generation = newGeneration;
            if (idleCount == 0) {
                return Collections.emptyList();
            }
            List<CachedStatement> drained = new ArrayList<>(idleCount);
            for (ArrayDeque<CachedStatement> deque : idleBySql.values()) {
                drained.addAll(deque);
            }
            idleBySql.clear();
            idleCount = 0;
            return drained;
        }
    }

    /**
     * A view over a parameter root whose close() is a no-op.
     * {@link FlightSqlClient.PreparedStatement#clearParameters()} closes the
     * root it was given; passing this wrapper keeps ownership of the real root
     * (and its buffers) with the SDK so it can be closed exactly once.
     */
    private static final class NonOwningRoot extends VectorSchemaRoot {
        NonOwningRoot(VectorSchemaRoot delegate) {
            super(delegate.getSchema(), delegate.getFieldVectors(), delegate.getRowCount());
        }

        @Override
        public void close() {
            // The delegate owns the vectors; SpiceClient closes it.
        }
    }

    /**
     * Builds (or rebuilds) all Flight channels, including the gRPC channels and
     * auth handshakes. Called during construction, after {@link #reset()}, and
     * on UNAUTHENTICATED recovery.
     *
     * <p>Each gRPC channel is configured with:</p>
     * <ul>
     *   <li>{@code dns:///} target scheme for periodic DNS re-resolution behind load balancers</li>
     *   <li>HTTP/2 keep-alive (30s interval, 10s timeout) to detect dead connections quickly</li>
     * </ul>
     */
    private synchronized void buildFlightChannels() {
        FlightChannel[] newChannels = new FlightChannel[channelCount];
        try {
            for (int i = 0; i < channelCount; i++) {
                newChannels[i] = buildFlightChannel();
            }
        } catch (RuntimeException | Error e) {
            for (FlightChannel channel : newChannels) {
                if (channel != null) {
                    closeChannelQuietly(channel, e);
                }
            }
            throw e;
        }
        this.channels = newChannels;
        // Any cached prepared statements belong to the previous connections.
        closeStatementsQuietly(statementCache.swapGeneration(newChannels));
    }

    /**
     * Whether the API key is sent directly as {@code Authorization: Bearer <key>}
     * on every Flight call. Used for plain keys (no app ID), as configured on a
     * Spice OSS runtime secured with an API key.
     */
    boolean usesBearerAuth() {
        return !Strings.isNullOrEmpty(apiKey) && Strings.isNullOrEmpty(appId);
    }

    /**
     * Whether the client exchanges its app ID and API key for a session token
     * through the Flight Basic handshake (Spice Cloud keys).
     */
    private boolean usesHandshakeAuth() {
        return !Strings.isNullOrEmpty(apiKey) && !Strings.isNullOrEmpty(appId);
    }

    /**
     * Maps a configured Flight address onto the {@code grpc+tls} or
     * {@code grpc+tcp} scheme that {@code buildFlightChannel()} dials.
     *
     * <p>
     * URI schemes are case-insensitive (RFC 3986), so {@code HTTPS://} selects
     * TLS exactly as {@code https://} does. A scheme that is neither explicitly
     * TLS nor explicitly plaintext is rejected: falling back to plaintext would
     * send the API key and query traffic unencrypted to an address the caller
     * may have meant to secure (e.g. {@code grpcs://}).
     *
     * @param address the configured Flight address
     * @return the address with a canonical {@code grpc+tls} or {@code grpc+tcp}
     *         scheme and the original host and port
     * @throws IllegalArgumentException if the scheme is unsupported or the
     *                                  address has no host
     */
    static URI normalizeFlightAddress(URI address) {
        if (address == null) {
            throw new IllegalArgumentException("flightAddress can't be null");
        }
        String scheme = address.getScheme();
        if (scheme == null) {
            throw new IllegalArgumentException("Flight address has no scheme; " + SUPPORTED_FLIGHT_SCHEMES);
        }
        String canonicalScheme;
        switch (scheme.toLowerCase(Locale.ROOT)) {
            case "https":
            case "grpc+tls":
                canonicalScheme = "grpc+tls";
                break;
            case "http":
            case "grpc":
            case "grpc+tcp":
                canonicalScheme = "grpc+tcp";
                break;
            default:
                throw new IllegalArgumentException(
                        "Unsupported Flight address scheme \"" + scheme + "\"; " + SUPPORTED_FLIGHT_SCHEMES);
        }
        // getHost() is null when the authority is not a valid server address
        // (e.g. a host name containing '_'); dialling it would target "null".
        String host = address.getHost();
        if (Strings.isNullOrEmpty(host)) {
            throw new IllegalArgumentException("Flight address must include a valid host name");
        }
        try {
            return new URI(canonicalScheme, null, host, address.getPort(), null, null, null);
        } catch (URISyntaxException e) {
            throw new IllegalArgumentException("Invalid Flight address: " + e.getMessage(), e);
        }
    }

    private FlightChannel buildFlightChannel() {
        // Build a gRPC channel using forTarget() with the "dns:///" scheme so that
        // gRPC's DnsNameResolver periodically re-resolves the hostname. This is critical
        // for long-lived clients connecting to load-balanced endpoints (e.g. AWS ALBs)
        // where backend IPs can change. Arrow Flight's default FlightClient.Builder uses
        // NettyChannelBuilder.forAddress(SocketAddress), which resolves DNS exactly once
        // at construction time and never re-resolves, causing clients to get stuck on
        // stale IPs.
        boolean useTls = this.flightAddress.getScheme().equals("grpc+tls");
        String host = this.flightAddress.getHost();
        int port = this.flightAddress.getPort();
        if (port == -1) {
            port = useTls ? 443 : 80;
        }
        // Wrap IPv6 literals in brackets for a valid dns:/// target
        if (host != null && host.indexOf(':') >= 0 && !host.startsWith("[")) {
            host = "[" + host + "]";
        }
        String target = "dns:///" + host + ":" + port;

        NettyChannelBuilder channelBuilder = NettyChannelBuilder.forTarget(target);
        if (useTls) {
            try {
                var sslContextBuilder = GrpcSslContexts.forClient();
                if (this.tlsClientCertFile != null && this.tlsClientKeyFile != null) {
                    sslContextBuilder.keyManager(
                            new java.io.File(this.tlsClientCertFile),
                            new java.io.File(this.tlsClientKeyFile));
                }
                if (this.tlsRootCertFile != null) {
                    sslContextBuilder.trustManager(new java.io.File(this.tlsRootCertFile));
                }
                channelBuilder.useTransportSecurity()
                        .sslContext(sslContextBuilder.build());
            } catch (Exception e) {
                throw new RuntimeException("Failed to configure TLS for Flight client", e);
            }
        } else {
            channelBuilder.usePlaintext();
        }
        channelBuilder
                // HTTP/2 keep-alive to detect dead/idle connections behind load balancers
                .keepAliveTime(KEEPALIVE_TIME_SECONDS, java.util.concurrent.TimeUnit.SECONDS)
                .keepAliveTimeout(KEEPALIVE_TIMEOUT_SECONDS, java.util.concurrent.TimeUnit.SECONDS)
                .keepAliveWithoutCalls(true)
                .maxInboundMessageSize(MAX_INBOUND_MESSAGE_SIZE)
                .maxInboundMetadataSize(MAX_INBOUND_METADATA_SIZE)
                // gRPC drops a user-agent set as call metadata; the channel option is the one it sends.
                .userAgent(userAgentString());
        ManagedChannel channel = channelBuilder.build();

        try {
            CredentialCallOption auth = null;
            FlightClient client;
            if (Strings.isNullOrEmpty(apiKey)) {
                client = FlightGrpcUtils.createFlightClient(allocator, channel);
                logger.debug("Flight channel built (unauthenticated) - target={}", target);
            } else {
                // prepare additional headers to insert into Flight requests
                Map<String, String> headers = new HashMap<>();

                if (usesBearerAuth()) {
                    // Spice OSS runtimes secured with an API key accept only a Bearer
                    // token. The key is the credential itself, so there is no handshake.
                    headers.put("authorization", "Bearer " + this.apiKey);
                    List<FlightClientMiddleware.Factory> middleware = new ArrayList<>();
                    middleware.add(new HeaderAuthMiddlewareFactory(null, headers));
                    client = FlightGrpcUtils.createFlightClient(allocator, channel, middleware);
                    logger.debug("Flight channel built (bearer API key) - target={}", target);
                } else {
                    final ClientIncomingAuthHeaderMiddleware.Factory authFactory =
                            new ClientIncomingAuthHeaderMiddleware.Factory(new ClientBearerHeaderHandler());

                    // Combine auth and custom header middleware into a single factory
                    final HeaderAuthMiddlewareFactory combinedFactory = new HeaderAuthMiddlewareFactory(authFactory,
                            headers);

                    List<FlightClientMiddleware.Factory> middleware = new ArrayList<>();
                    middleware.add(combinedFactory);

                    client = FlightGrpcUtils.createFlightClient(allocator, channel, middleware);
                    client.handshake(new CredentialCallOption(new BasicAuthCredentialWriter(this.appId, this.apiKey)));
                    auth = authFactory.getCredentialCallOption();
                    logger.debug("Flight channel built (authenticated) - target={}, appId={}", target, this.appId);
                }
            }

            List<CallOption> options = new ArrayList<>(2);
            if (auth != null) {
                options.add(auth);
            }
            CallOption[] streamOptions = options.toArray(new CallOption[0]);
            if (queryTimeout != null) {
                options.add(CallOptions.timeout(queryTimeout.toMillis(), java.util.concurrent.TimeUnit.MILLISECONDS));
            }
            CallOption[] callOptions = options.toArray(new CallOption[0]);

            return new FlightChannel(channel, new FlightSqlClient(client), client, callOptions, streamOptions);
        } catch (Exception e) {
            // Ensure the channel is shut down if client creation or handshake fails
            // to avoid leaking threads and file descriptors on repeated rebuild attempts.
            try {
                channel.shutdownNow();
            } catch (Exception suppressed) {
                e.addSuppressed(suppressed);
            }
            throw e;
        }
    }

    /**
     * Returns the current channels, lazily rebuilding them if necessary
     * (e.g. after a failed rebuild). Lock-free on the hot path.
     */
    private FlightChannel[] currentChannels() {
        FlightChannel[] snapshot = this.channels;
        if (snapshot != null) {
            return snapshot;
        }
        synchronized (this) {
            if (closed) {
                throw new IllegalStateException("SpiceClient is closed");
            }
            if (this.channels == null) {
                buildFlightChannels();
            }
            return this.channels;
        }
    }

    private FlightChannel selectChannel(FlightChannel[] snapshot) {
        if (snapshot.length == 1) {
            return snapshot[0];
        }
        return snapshot[Math.floorMod(channelSelector.getAndIncrement(), snapshot.length)];
    }

    /**
     * Resets the underlying gRPC transport by closing the current Flight channels and
     * cached prepared statements, then immediately establishes fresh connections with
     * a new DNS lookup and TLS handshake.
     * This ensures the next {@link #sql(String)} or {@link #sqlWithParams(String, Object...)}
     * call does not incur connection setup overhead.
     *
     * <p>Use this method to recover from unrecoverable transport failures such as:</p>
     * <ul>
     *   <li>SSLHandshakeException with mismatched certificates (e.g. load-balancer routing to wrong backend)</li>
     *   <li>Persistent UNAVAILABLE errors after exhausting retries</li>
     *   <li>Stale connections pinned to decommissioned backend IPs</li>
     * </ul>
     *
     * <p>Example usage for long-lived clients:</p>
     * <pre>{@code
     * try {
     *     return client.sql(sql);
     * } catch (ExecutionException e) {
     *     if (isTransportFailure(e.getCause())) {
     *         client.reset();
     *         return client.sql(sql); // retry with fresh connection
     *     }
     *     throw e;
     * }
     * }</pre>
     */
    public synchronized void reset() {
        if (closed) {
            throw new IllegalStateException("Cannot reset a closed SpiceClient");
        }
        logger.info("Resetting SpiceClient transport");

        // Close cached prepared statements while their channels still accept
        // RPCs, then retire the channels (graceful shutdown; deferred close so
        // concurrent in-flight queries can finish on them).
        closeStatementsQuietly(statementCache.swapGeneration(null));
        retireChannelsLocked();
        sweepRetiredChannels(false);

        // Eagerly re-establish the connections so the next query has no setup overhead
        buildFlightChannels();

        logger.info("SpiceClient transport reset and reconnected.");
    }

    /**
     * Rebuilds the transport once when the server reports UNAUTHENTICATED —
     * typically an expired handshake bearer token on a long-lived client. The
     * generation check makes concurrent failures trigger a single rebuild, and
     * the retryer then re-attempts the query on the fresh connection.
     */
    private void maybeRebuildOnAuthError(FlightRuntimeException e, FlightChannel[] expected) {
        if (e.status().code() != FlightStatusCode.UNAUTHENTICATED || !usesHandshakeAuth()) {
            return;
        }
        synchronized (this) {
            if (closed || this.channels != expected) {
                return;
            }
            logger.info("Received UNAUTHENTICATED from server; re-authenticating with a fresh handshake");
            closeStatementsQuietly(statementCache.swapGeneration(null));
            retireChannelsLocked();
            sweepRetiredChannels(false);
            try {
                buildFlightChannels();
            } catch (RuntimeException rebuildError) {
                // Leave channels null: the next query attempt rebuilds lazily.
                logger.warn("Re-authentication failed: {}", rebuildError.getMessage());
            }
        }
    }

    /**
     * Builds an SSLContext configured with the custom CA and/or client certificate
     * for the JDK HTTP client.
     */
    private javax.net.ssl.SSLContext buildSslContext() throws Exception {
        // Ensure BouncyCastle provider is registered for PEM private key parsing
        if (java.security.Security.getProvider("BC") == null) {
            java.security.Security.addProvider(new org.bouncycastle.jce.provider.BouncyCastleProvider());
        }

        javax.net.ssl.KeyManager[] keyManagers = null;
        javax.net.ssl.TrustManager[] trustManagers = null;

        if (this.tlsClientCertFile != null && this.tlsClientKeyFile != null) {
            // Load the client certificate
            java.security.cert.CertificateFactory cf = java.security.cert.CertificateFactory.getInstance("X.509");
            java.security.cert.Certificate clientCert;
            try (java.io.FileInputStream fis = new java.io.FileInputStream(this.tlsClientCertFile)) {
                clientCert = cf.generateCertificate(fis);
            }

            // Parse the PEM private key using BouncyCastle
            java.security.PrivateKey privateKey;
            try (java.io.FileReader keyReader = new java.io.FileReader(this.tlsClientKeyFile,
                    java.nio.charset.StandardCharsets.UTF_8);
                    org.bouncycastle.openssl.PEMParser pemParser = new org.bouncycastle.openssl.PEMParser(keyReader)) {
                Object parsed = pemParser.readObject();
                org.bouncycastle.openssl.jcajce.JcaPEMKeyConverter converter =
                        new org.bouncycastle.openssl.jcajce.JcaPEMKeyConverter().setProvider("BC");
                if (parsed instanceof org.bouncycastle.asn1.pkcs.PrivateKeyInfo) {
                    privateKey = converter.getPrivateKey((org.bouncycastle.asn1.pkcs.PrivateKeyInfo) parsed);
                } else if (parsed instanceof org.bouncycastle.openssl.PEMKeyPair) {
                    privateKey = converter
                            .getPrivateKey(((org.bouncycastle.openssl.PEMKeyPair) parsed).getPrivateKeyInfo());
                } else {
                    throw new IllegalArgumentException("Unsupported PEM key format in " + this.tlsClientKeyFile);
                }
            }

            // Build a KeyStore with the client identity
            java.security.KeyStore keyStore = java.security.KeyStore.getInstance("PKCS12");
            keyStore.load(null, null);
            keyStore.setKeyEntry("client", privateKey, new char[0],
                    new java.security.cert.Certificate[] { clientCert });
            javax.net.ssl.KeyManagerFactory kmf = javax.net.ssl.KeyManagerFactory.getInstance(
                    javax.net.ssl.KeyManagerFactory.getDefaultAlgorithm());
            kmf.init(keyStore, new char[0]);
            keyManagers = kmf.getKeyManagers();
        }

        if (this.tlsRootCertFile != null) {
            java.security.cert.CertificateFactory cf = java.security.cert.CertificateFactory.getInstance("X.509");
            java.security.KeyStore trustStore = java.security.KeyStore
                    .getInstance(java.security.KeyStore.getDefaultType());
            trustStore.load(null, null);
            try (java.io.FileInputStream fis = new java.io.FileInputStream(this.tlsRootCertFile)) {
                int i = 0;
                for (java.security.cert.Certificate cert : cf.generateCertificates(fis)) {
                    trustStore.setCertificateEntry("custom-ca-" + i++, cert);
                }
            }
            javax.net.ssl.TrustManagerFactory tmf = javax.net.ssl.TrustManagerFactory.getInstance(
                    javax.net.ssl.TrustManagerFactory.getDefaultAlgorithm());
            tmf.init(trustStore);
            trustManagers = tmf.getTrustManagers();
        }

        javax.net.ssl.SSLContext sslContext = javax.net.ssl.SSLContext.getInstance("TLS");
        sslContext.init(keyManagers, trustManagers, null);
        return sslContext;
    }

    /**
     * Returns the HTTP client, creating it on first use.
     */
    private HttpClient httpClient() {
        HttpClient client = this.httpClient;
        if (client != null) {
            return client;
        }
        synchronized (this) {
            if (this.httpClient == null) {
                HttpClient.Builder httpBuilder = HttpClient.newBuilder()
                        .connectTimeout(HTTP_CONNECT_TIMEOUT);
                if (this.tlsRootCertFile != null
                        || (this.tlsClientCertFile != null && this.tlsClientKeyFile != null)) {
                    try {
                        httpBuilder.sslContext(buildSslContext());
                    } catch (Exception e) {
                        throw new RuntimeException("Failed to configure TLS for HTTP client", e);
                    }
                }
                this.httpClient = httpBuilder.build();
            }
            return this.httpClient;
        }
    }

    /**
     * Initializes the cached retryer instances.
     * Called from constructor and must be called after maxRetries is set.
     */
    private void initRetryers() {
        this.flightRetryer = buildRetryer();
        this.readerRetryer = buildRetryer();
    }

    private <T> Retryer<T> buildRetryer() {
        return RetryerBuilder.<T>newBuilder()
                .retryIfException(throwable -> throwable instanceof FlightRuntimeException
                        && shouldRetry(((FlightRuntimeException) throwable).status()))
                .withWaitStrategy(WaitStrategies.join(
                        WaitStrategies.exponentialWait(RETRY_BACKOFF_MULTIPLIER_MS, RETRY_BACKOFF_MAX_MS,
                                java.util.concurrent.TimeUnit.MILLISECONDS),
                        WaitStrategies.randomWait(1, java.util.concurrent.TimeUnit.MILLISECONDS,
                                RETRY_JITTER_MAX_MS, java.util.concurrent.TimeUnit.MILLISECONDS)))
                .withStopStrategy(StopStrategies.stopAfterAttempt(this.maxRetries + 1))
                .build();
    }

    /**
     * Runs sql against the Flight endpoint and streams the results back
     * synchronously.
     *
     * <p>
     * Returns once the result stream is open and its schema has arrived, so a
     * transient failure opening the stream (including a concurrent
     * {@link #reset()}) is retried like any other query failure.
     *
     * <p>
     * Use {@link #query(String)} instead to submit sql for asynchronous
     * execution on the runtime and poll for completion, which requires the
     * runtime to be running in distributed/scheduler mode.
     *
     * @param sql the SQL query to execute
     * @return a FlightStream with the query results
     * @throws ExecutionException if there is an error executing the query
     */
    public FlightStream sql(String sql) throws ExecutionException {
        if (Strings.isNullOrEmpty(sql)) {
            throw new IllegalArgumentException("No SQL query provided");
        }
        if (closed) {
            throw new IllegalStateException("Cannot query with a closed SpiceClient");
        }

        logger.debug("Executing query: {}", sql);
        try {
            FlightStream result = this.queryInternalWithRetry(sql);
            logger.debug("Query executed successfully");
            return result;
        } catch (RetryException e) {
            Throwable err = e.getLastFailedAttempt().getExceptionCause();
            logger.error("Query failed after {} attempts: {}", e.getNumberOfFailedAttempts(), err.getMessage());
            throw new ExecutionException("Failed to execute query due to error: " + err.toString(), err);
        }
    }

    /**
     * Executes a parameterized SQL query using Arrow Flight SQL prepared
     * statements.
     * This is the recommended method for queries with user input to prevent SQL
     * injection.
     * Parameters should use positional placeholders ($1, $2, etc.) in the SQL
     * query.
     *
     * <p>
     * Prepared statements are cached and reused for repeated executions of the
     * same SQL, saving the create/close round trips on every call.
     * </p>
     *
     * <p>
     * Parameters can be:
     * </p>
     * <ul>
     * <li>Simple Java values (int, long, String, boolean, etc.) - type will be
     * inferred</li>
     * <li>Param instances with explicit type annotation using Param factory
     * methods</li>
     * </ul>
     *
     * <p>
     * Example usage:
     * </p>
     *
     * <pre>
     * // With automatic type inference
     * ArrowReader reader = client.sqlWithParams(
     *     "SELECT * FROM table WHERE id = $1 AND name = $2",
     *     123, "test");
     *
     * // With explicit types
     * ArrowReader reader = client.sqlWithParams(
     *     "SELECT * FROM table WHERE id = $1 AND amount = $2",
     *     Param.int32(123), Param.float64(99.99));
     * </pre>
     *
     * <p>
     * Use {@link #queryWithParams(String, Object...)} instead to submit the
     * parameterized query for asynchronous execution on the runtime, which
     * requires distributed/scheduler mode.
     *
     * @param sql    the SQL query with positional parameter placeholders ($1, $2,
     *               etc.)
     * @param params the parameter values (can be plain values or Param instances)
     * @return an ArrowReader with the query results. The caller is responsible for
     *         closing the reader.
     * @throws ExecutionException if there is an error executing the query
     */
    public ArrowReader sqlWithParams(String sql, Object... params) throws ExecutionException {
        if (Strings.isNullOrEmpty(sql)) {
            throw new IllegalArgumentException("No SQL query provided");
        }
        if (closed) {
            throw new IllegalStateException("Cannot query with a closed SpiceClient");
        }

        logger.debug("Executing parameterized query with {} parameters: {}", params != null ? params.length : 0, sql);
        try {
            ArrowReader result = readerRetryer.call(() -> executeParameterizedQuery(sql, params));
            logger.debug("Parameterized query executed successfully");
            return result;
        } catch (RetryException e) {
            Throwable err = e.getLastFailedAttempt().getExceptionCause();
            logger.error("Parameterized query failed after {} attempts: {}", e.getNumberOfFailedAttempts(),
                    err.getMessage());
            throw new ExecutionException("Failed to execute parameterized query due to error: " + err.toString(), err);
        }
    }

    /**
     * Executes a single attempt of a parameterized query: bind + execute on a
     * cached prepared statement when available, falling back to a freshly
     * prepared statement when the cached one fails (e.g. the server restarted
     * and no longer knows the handle).
     */
    private ArrowReader executeParameterizedQuery(String sql, Object[] params) throws IOException {
        final FlightChannel[] snapshot = currentChannels();
        try (VectorSchemaRoot paramRoot = (params != null && params.length > 0) ? createParameterRoot(params)
                : null) {
            CachedStatement statement = statementCache.borrow(sql);
            FlightInfo info = null;
            if (statement != null) {
                try {
                    info = bindAndExecute(statement, paramRoot);
                } catch (FlightRuntimeException e) {
                    closeStatementQuietly(statement);
                    statement = null;
                    if (usesBearerAuth() && e.status().code() == FlightStatusCode.UNAUTHENTICATED) {
                        // A rejected Bearer API key is final; preparing a fresh statement
                        // would only resend it.
                        throw e;
                    }
                    logger.debug("Cached prepared statement failed ({}); preparing a fresh statement",
                            e.status().code());
                }
            }
            if (info == null) {
                FlightChannel channel = selectChannel(snapshot);
                try {
                    statement = new CachedStatement(channel.client.prepare(sql, channel.callOptions), channel,
                            snapshot);
                    info = bindAndExecute(statement, paramRoot);
                } catch (FlightRuntimeException e) {
                    if (statement != null) {
                        closeStatementQuietly(statement);
                    }
                    maybeRebuildOnAuthError(e, snapshot);
                    throw e;
                }
            }

            // The statement is healthy: return it to the cache before opening the
            // result stream so other threads can reuse it immediately.
            //
            // Safe because only bind+execute mutates statement state — and the
            // cache hands a statement to at most one thread at a time for that
            // phase. The result stream is served by the self-contained ticket
            // minted by execute(), not by live statement state: the previous
            // implementation closed the server-side statement outright at this
            // point (reader still open) and reads were unaffected, so a later
            // re-bind on the same handle cannot alter an already-issued ticket.
            if (!statementCache.give(sql, statement)) {
                closeStatementQuietly(statement);
            }

            try {
                return new FlightInfoReader(allocator, statement.channel.client, statement.channel.streamOptions,
                        info);
            } catch (FlightRuntimeException e) {
                maybeRebuildOnAuthError(e, snapshot);
                throw e;
            }
        }
    }

    /**
     * Binds the parameters (if any) and executes the prepared statement.
     * The parameter root is passed as a non-owning view: the statement's
     * clearParameters() closes only the view, never the caller's root.
     */
    private FlightInfo bindAndExecute(CachedStatement statement, VectorSchemaRoot paramRoot) {
        if (paramRoot != null) {
            statement.statement.setParameters(new NonOwningRoot(paramRoot));
        }
        try {
            return statement.statement.execute(statement.channel.callOptions);
        } finally {
            try {
                statement.statement.clearParameters();
            } catch (RuntimeException ignored) {
                // Best-effort: closing the non-owning view cannot fail meaningfully.
            }
        }
    }

    private void closeStatementQuietly(CachedStatement statement) {
        try {
            statement.statement.close(statement.channel.callOptions);
        } catch (Exception e) {
            logger.debug("Error closing prepared statement: {}", e.getMessage());
        }
    }

    private void closeStatementsQuietly(List<CachedStatement> statements) {
        for (CachedStatement statement : statements) {
            closeStatementQuietly(statement);
        }
    }

    private void closeChannelQuietly(FlightChannel channel, Throwable pending) {
        try {
            channel.client.close();
        } catch (Exception e) {
            if (pending != null) {
                pending.addSuppressed(e);
            } else {
                logger.warn("Error closing Flight channel: {}", e.getMessage());
            }
        }
    }

    /**
     * Retires the current channels: the gRPC transports are shut down
     * gracefully — in-flight RPCs and open result streams complete, new RPCs
     * fail with a retryable UNAVAILABLE — but the Flight clients (and their
     * buffer allocators) stay open until {@link #sweepRetiredChannels} sees
     * the transport terminate. Closing them inline would tear the allocator
     * out from under concurrent queries mid-RPC.
     * Must be called while holding the client monitor.
     */
    private void retireChannelsLocked() {
        FlightChannel[] snapshot = this.channels;
        if (snapshot == null) {
            return;
        }
        for (FlightChannel channel : snapshot) {
            try {
                channel.grpcChannel.shutdown();
            } catch (RuntimeException e) {
                logger.warn("Error shutting down Flight transport: {}", e.getMessage());
            }
            retiredChannels.add(channel);
        }
        this.channels = null;
    }

    /**
     * Closes retired channels whose transport has fully terminated (no RPCs or
     * streams remain). With {@code force}, closes them regardless — used by
     * {@link #close()}, where interrupting anything still in flight is the
     * documented behavior.
     * Must be called while holding the client monitor.
     */
    private void sweepRetiredChannels(boolean force) {
        for (java.util.Iterator<FlightChannel> it = retiredChannels.iterator(); it.hasNext();) {
            FlightChannel channel = it.next();
            if (force || channel.grpcChannel.isTerminated()) {
                closeChannelQuietly(channel, null);
                it.remove();
            }
        }
    }

    /**
     * Creates a VectorSchemaRoot containing the parameter values.
     * The caller is responsible for closing the returned root.
     * Package-private for tests.
     */
    VectorSchemaRoot createParameterRoot(Object... params) {
        final int numParams = params.length;

        // Single pass: build schema fields directly (no intermediate arrays)
        List<Field> fields = new ArrayList<>(numParams);
        for (int i = 0; i < numParams; i++) {
            Object param = params[i];
            ArrowType type;
            if (param instanceof Param) {
                Param p = (Param) param;
                if (p.hasExplicitType()) {
                    type = p.getType();
                    checkParameterType(type, i + 1);
                } else {
                    type = inferArrowType(p.getValue());
                }
            } else {
                type = inferArrowType(param);
            }
            String fieldName = (i < PARAM_NAMES.length) ? PARAM_NAMES[i] : "$" + (i + 1);
            fields.add(new Field(fieldName, FieldType.nullable(type), null));
        }
        Schema schema = new Schema(fields);

        // Create a VectorSchemaRoot sized for a single row of parameters —
        // without setInitialCapacity(1), allocateNew() reserves Arrow's default
        // ~3970-slot buffers per vector for what is always a 1-row binding.
        VectorSchemaRoot root = VectorSchemaRoot.create(schema, allocator);
        for (FieldVector vector : root.getFieldVectors()) {
            vector.setInitialCapacity(1);
        }
        try {
            root.allocateNew();

            // Populate vectors — read value from original params to avoid intermediate arrays
            for (int i = 0; i < numParams; i++) {
                Object param = params[i];
                Object value = (param instanceof Param) ? ((Param) param).getValue() : param;
                FieldVector vector = root.getVector(i);
                appendValueToVector(vector, 0, value, vector.getField().getType());
                vector.setValueCount(1);
            }

            root.setRowCount(1);
        } catch (RuntimeException e) {
            // Free the buffers allocated above: the caller never receives the
            // root, so without this the allocator reports a leak on close().
            root.close();
            throw e;
        }

        logger.debug("Created parameter root: rowCount={}, schema={}",
                root.getRowCount(), root.getSchema());

        return root;
    }

    /**
     * Refuses an explicit parameter type that Arrow does not define, or that
     * this library cannot build a vector for.
     *
     * @throws IllegalArgumentException naming the parameter and what to use
     */
    static void checkParameterType(ArrowType type, int position) {
        String problem = null;
        switch (type.getTypeID()) {
            case Time: {
                ArrowType.Time time = (ArrowType.Time) type;
                TimeUnit unit = time.getUnit();
                if (unit == null) {
                    problem = "a Time parameter needs a time unit";
                } else if (unit == TimeUnit.SECOND || unit == TimeUnit.MILLISECOND) {
                    if (time.getBitWidth() != 32) {
                        problem = "a Time parameter in " + unit + " is 32 bits wide, not " + time.getBitWidth()
                                + ": use Param.time32, or Param.time64 for MICROSECOND or NANOSECOND";
                    }
                } else if (time.getBitWidth() != 64) {
                    problem = "a Time parameter in " + unit + " is 64 bits wide, not " + time.getBitWidth()
                            + ": use Param.time64, or Param.time32 for SECOND or MILLISECOND";
                }
                break;
            }
            case Timestamp:
                if (((ArrowType.Timestamp) type).getUnit() == null) {
                    problem = "a Timestamp parameter needs a time unit";
                }
                break;
            case Duration:
                if (((ArrowType.Duration) type).getUnit() == null) {
                    problem = "a Duration parameter needs a time unit";
                }
                break;
            case Date:
                if (((ArrowType.Date) type).getUnit() == null) {
                    problem = "a Date parameter needs a date unit";
                }
                break;
            case FloatingPoint:
                if (((ArrowType.FloatingPoint) type).getPrecision() == null) {
                    problem = "a FloatingPoint parameter needs a precision";
                }
                break;
            case Decimal: {
                ArrowType.Decimal decimal = (ArrowType.Decimal) type;
                int bitWidth = decimal.getBitWidth();
                if (bitWidth != 128 && bitWidth != 256) {
                    problem = "a Decimal parameter is 128 or 256 bits wide, not " + bitWidth;
                    break;
                }
                int maxPrecision = bitWidth == 128 ? 38 : 76;
                if (decimal.getPrecision() < 1 || decimal.getPrecision() > maxPrecision) {
                    problem = "a Decimal" + bitWidth + " parameter has a precision of 1 to " + maxPrecision
                            + ", not " + decimal.getPrecision();
                } else if (decimal.getScale() > decimal.getPrecision()) {
                    problem = "a Decimal" + bitWidth + " parameter cannot have a scale (" + decimal.getScale()
                            + ") greater than its precision (" + decimal.getPrecision() + ")";
                }
                break;
            }
            case FixedSizeBinary:
                if (((ArrowType.FixedSizeBinary) type).getByteWidth() < 1) {
                    problem = "a FixedSizeBinary parameter needs a byte width of 1 or more, not "
                            + ((ArrowType.FixedSizeBinary) type).getByteWidth();
                }
                break;
            default:
                break;
        }
        if (problem != null) {
            throw new IllegalArgumentException("Parameter $" + position + " has type " + type + ": " + problem);
        }
    }

    // Cached ArrowTypes for type inference (immutable, thread-safe)
    private static final ArrowType INFER_INT8 = new ArrowType.Int(8, true);
    private static final ArrowType INFER_INT16 = new ArrowType.Int(16, true);
    private static final ArrowType INFER_INT32 = new ArrowType.Int(32, true);
    private static final ArrowType INFER_INT64 = new ArrowType.Int(64, true);
    private static final ArrowType INFER_FLOAT32 = new ArrowType.FloatingPoint(FloatingPointPrecision.SINGLE);
    private static final ArrowType INFER_FLOAT64 = new ArrowType.FloatingPoint(FloatingPointPrecision.DOUBLE);
    private static final ArrowType INFER_DATE32 = new ArrowType.Date(DateUnit.DAY);
    private static final ArrowType INFER_TIME64_MICRO = new ArrowType.Time(TimeUnit.MICROSECOND, 64);
    private static final ArrowType INFER_TIMESTAMP_MICRO_UTC = new ArrowType.Timestamp(TimeUnit.MICROSECOND, "UTC");
    private static final ArrowType INFER_TIMESTAMP_MICRO_NAIVE = new ArrowType.Timestamp(TimeUnit.MICROSECOND, null);
    private static final ArrowType INFER_DURATION_MICRO = new ArrowType.Duration(TimeUnit.MICROSECOND);
    private static final int MAX_DECIMAL128_PRECISION = 38;
    private static final int MAX_DECIMAL256_PRECISION = 76;

    /**
     * Infers the Arrow type from a Java value.
     * Uses cached type instances for common types to minimize allocations.
     */
    private ArrowType inferArrowType(Object value) {
        if (value == null) {
            return ArrowType.Null.INSTANCE;
        }

        // Integer types - use cached instances
        if (value instanceof Byte) {
            return INFER_INT8;
        }
        if (value instanceof Short) {
            return INFER_INT16;
        }
        if (value instanceof Integer) {
            return INFER_INT32;
        }
        if (value instanceof Long) {
            return INFER_INT64;
        }

        // Floating point types - use cached instances
        if (value instanceof Float) {
            return INFER_FLOAT32;
        }
        if (value instanceof Double) {
            return INFER_FLOAT64;
        }

        // String and binary types - already use singleton INSTANCE
        if (value instanceof String) {
            return ArrowType.Utf8.INSTANCE;
        }
        if (value instanceof byte[]) {
            return ArrowType.Binary.INSTANCE;
        }

        // Boolean - already uses singleton INSTANCE
        if (value instanceof Boolean) {
            return ArrowType.Bool.INSTANCE;
        }

        // Temporal types - use cached instances
        if (value instanceof LocalDate) {
            return INFER_DATE32;
        }
        if (value instanceof LocalTime) {
            return INFER_TIME64_MICRO;
        }
        if (value instanceof LocalDateTime) {
            return INFER_TIMESTAMP_MICRO_UTC;
        }
        if (value instanceof Instant) {
            return INFER_TIMESTAMP_MICRO_UTC;
        }
        if (value instanceof OffsetDateTime) {
            return new ArrowType.Timestamp(TimeUnit.MICROSECOND,
                    Param.arrowTimezone(((OffsetDateTime) value).getOffset()));
        }
        if (value instanceof ZonedDateTime) {
            return new ArrowType.Timestamp(TimeUnit.MICROSECOND,
                    Param.arrowTimezone(((ZonedDateTime) value).getZone()));
        }
        if (value instanceof java.sql.Timestamp) {
            // JDBC semantics: a wall-clock timestamp without a zone.
            return INFER_TIMESTAMP_MICRO_NAIVE;
        }
        if (value instanceof Duration) {
            return INFER_DURATION_MICRO;
        }

        // Decimal - must create new instance due to precision/scale
        if (value instanceof BigDecimal) {
            BigDecimal bd = (BigDecimal) value;
            // A negative scale (1E+2, or any stripTrailingZeros() result) is
            // bound as the same integer at scale 0, so the inferred type and
            // the written value agree.
            long scale = Math.max(bd.scale(), 0);
            long digits = bd.signum() == 0 ? 1L : (long) bd.precision() - Math.min(bd.scale(), 0);
            long precision = Math.max(digits, scale + 1);
            if (precision <= MAX_DECIMAL256_PRECISION && bd.scale() < 0) {
                bd = bd.setScale(0);
            }
            if (precision <= MAX_DECIMAL128_PRECISION) {
                return new ArrowType.Decimal((int) precision, (int) scale, 128);
            }
            if (precision <= MAX_DECIMAL256_PRECISION) {
                return new ArrowType.Decimal((int) precision, (int) scale, 256);
            }
            throw new IllegalArgumentException(
                    "Decimal parameter " + bd + " needs precision " + precision
                            + ", more than the " + MAX_DECIMAL256_PRECISION
                            + " digits a decimal256 holds. Bind it as a string instead.");
        }

        throw new IllegalArgumentException(
                "Unsupported parameter type: " + value.getClass().getName() +
                        ". Use Param.of(value, type) for explicit type control.");
    }

    /**
     * Appends a value to an Arrow vector at the specified index.
     * Uses setSafe methods to properly handle validity buffer and auto-expansion.
     */
    @SuppressWarnings("deprecation")
    private void appendValueToVector(FieldVector vector, int index, Object value, ArrowType type) {
        if (value == null) {
            vector.setNull(index);
            return;
        }

        try {
            // Integer vectors - use setSafe for proper validity buffer handling
            if (vector instanceof TinyIntVector) {
                ((TinyIntVector) vector).setSafe(index, (byte) integerInRange(value, Byte.MIN_VALUE, Byte.MAX_VALUE, type));
            } else if (vector instanceof SmallIntVector) {
                ((SmallIntVector) vector).setSafe(index,
                        (short) integerInRange(value, Short.MIN_VALUE, Short.MAX_VALUE, type));
            } else if (vector instanceof IntVector) {
                ((IntVector) vector).setSafe(index,
                        (int) integerInRange(value, Integer.MIN_VALUE, Integer.MAX_VALUE, type));
            } else if (vector instanceof BigIntVector) {
                ((BigIntVector) vector).setSafe(index,
                        integerInRange(value, Long.MIN_VALUE, Long.MAX_VALUE, type));
            }
            // Unsigned integer vectors
            else if (vector instanceof UInt1Vector) {
                ((UInt1Vector) vector).setSafe(index, (byte) integerInRange(value, 0, MAX_UINT8, type));
            } else if (vector instanceof UInt2Vector) {
                // Convert char to int for UInt2Vector
                if (value instanceof Character) {
                    ((UInt2Vector) vector).setSafe(index, (int) ((Character) value).charValue());
                } else {
                    ((UInt2Vector) vector).setSafe(index, (int) integerInRange(value, 0, MAX_UINT16, type));
                }
            } else if (vector instanceof UInt4Vector) {
                ((UInt4Vector) vector).setSafe(index, (int) integerInRange(value, 0, MAX_UINT32, type));
            } else if (vector instanceof UInt8Vector) {
                if (value instanceof BigInteger) {
                    ((UInt8Vector) vector).setSafe(index,
                            bigIntegerInRange((BigInteger) value, BigInteger.ZERO, MAX_UINT64, type));
                } else if (isNonIntegerNumber(value)) {
                    ((UInt8Vector) vector).setSafe(index,
                            wholeNumberInRange((Number) value, BigInteger.ZERO, MAX_UINT64, type));
                } else {
                    ((UInt8Vector) vector).setSafe(index, exactUnsignedLong((Number) value, type));
                }
            }
            // Floating point vectors
            else if (vector instanceof Float4Vector) {
                Number number = (Number) value;
                ((Float4Vector) vector).setSafe(index, (float) finiteStaysFinite(number, number.floatValue(), type));
            } else if (vector instanceof Float8Vector) {
                Number number = (Number) value;
                ((Float8Vector) vector).setSafe(index, finiteStaysFinite(number, number.doubleValue(), type));
            }
            // String vectors
            else if (vector instanceof VarCharVector) {
                ((VarCharVector) vector).setSafe(index, utf8(textOf(value, type)));
            } else if (vector instanceof LargeVarCharVector) {
                ((LargeVarCharVector) vector).setSafe(index, utf8(textOf(value, type)));
            }
            // Binary vectors
            else if (vector instanceof VarBinaryVector) {
                ((VarBinaryVector) vector).setSafe(index, (byte[]) value);
            } else if (vector instanceof LargeVarBinaryVector) {
                ((LargeVarBinaryVector) vector).setSafe(index, (byte[]) value);
            }
            // Boolean vector
            else if (vector instanceof BitVector) {
                ((BitVector) vector).setSafe(index, ((Boolean) value) ? 1 : 0);
            }
            // Date vectors
            else if (vector instanceof DateDayVector) {
                ((DateDayVector) vector).setSafe(index, (int) toDateValue((LocalDate) value, DateUnit.DAY));
            } else if (vector instanceof DateMilliVector) {
                ((DateMilliVector) vector).setSafe(index, toDateValue((LocalDate) value, DateUnit.MILLISECOND));
            }
            // Time vectors
            else if (vector instanceof TimeSecVector) {
                LocalTime time = (LocalTime) value;
                ((TimeSecVector) vector).setSafe(index, time.toSecondOfDay());
            } else if (vector instanceof TimeMilliVector) {
                LocalTime time = (LocalTime) value;
                ((TimeMilliVector) vector).setSafe(index, (int) (time.toNanoOfDay() / 1_000_000));
            } else if (vector instanceof TimeMicroVector) {
                LocalTime time = (LocalTime) value;
                ((TimeMicroVector) vector).setSafe(index, time.toNanoOfDay() / 1_000);
            } else if (vector instanceof TimeNanoVector) {
                LocalTime time = (LocalTime) value;
                ((TimeNanoVector) vector).setSafe(index, time.toNanoOfDay());
            }
            // Timestamp vectors (all units, with or without a timezone)
            else if (vector instanceof TimeStampVector) {
                ArrowType.Timestamp tsType = (ArrowType.Timestamp) vector.getField().getType();
                ((TimeStampVector) vector).setSafe(index,
                        toEpochValue(value, tsType.getUnit(), tsType.getTimezone()));
            }
            // Duration vector
            else if (vector instanceof DurationVector) {
                long durationValue = toDurationValue((Duration) value,
                        ((ArrowType.Duration) type).getUnit());
                ((DurationVector) vector).setSafe(index, durationValue);
            }
            // Decimal vector
            else if (vector instanceof DecimalVector) {
                DecimalVector decVector = (DecimalVector) vector;
                decVector.setSafe(index,
                        fitDecimal((BigDecimal) value, decVector.getPrecision(), decVector.getScale()));
            } else if (vector instanceof Decimal256Vector) {
                Decimal256Vector decVector = (Decimal256Vector) vector;
                decVector.setSafe(index,
                        fitDecimal((BigDecimal) value, decVector.getPrecision(), decVector.getScale()));
            }
            // Half-precision float: Param.float16 carries the IEEE 754 bits as a short
            else if (vector instanceof Float2Vector) {
                ((Float2Vector) vector).setSafe(index, (Short) value);
            }
            // Fixed-size binary: the value must be exactly the declared width
            else if (vector instanceof FixedSizeBinaryVector) {
                FixedSizeBinaryVector fsbVector = (FixedSizeBinaryVector) vector;
                byte[] bytes = (byte[]) value;
                if (bytes.length != fsbVector.getByteWidth()) {
                    throw new IllegalArgumentException("A FixedSizeBinary(" + fsbVector.getByteWidth()
                            + ") parameter needs exactly " + fsbVector.getByteWidth() + " bytes, got "
                            + bytes.length + " bytes");
                }
                fsbVector.setSafe(index, bytes);
            } else {
                throw new IllegalArgumentException("Unsupported vector type: " + vector.getClass().getName());
            }
        } catch (ClassCastException e) {
            throw new IllegalArgumentException(
                    "Cannot convert value of type " + value.getClass().getName() +
                            " to " + vector.getClass().getSimpleName(),
                    e);
        }
    }

    private static final long MAX_UINT8 = 0xFFL;
    private static final long MAX_UINT16 = 0xFFFFL;
    private static final long MAX_UINT32 = 0xFFFF_FFFFL;
    private static final BigInteger MAX_UINT64 = BigInteger.ONE.shiftLeft(64).subtract(BigInteger.ONE);

    /**
     * Returns an integer parameter as a long, rejecting a {@code Number}
     * outside {@code min..max} or with a fractional part, which narrowing
     * would bind as a different number.
     *
     * @throws IllegalArgumentException if the value is out of range or not a
     *                                  whole number
     */
    static long integerInRange(Object value, long min, long max, ArrowType type) {
        if (value instanceof BigInteger) {
            return bigIntegerInRange((BigInteger) value, BigInteger.valueOf(min), BigInteger.valueOf(max), type);
        }
        if (isNonIntegerNumber(value)) {
            return wholeNumberInRange((Number) value, BigInteger.valueOf(min), BigInteger.valueOf(max), type);
        }
        long number = exactLong((Number) value, type);
        if (number < min || number > max) {
            throw new IllegalArgumentException("Integer parameter " + number + " is out of range for " + type
                    + " (" + min + " to " + max + ")");
        }
        return number;
    }

    /**
     * Returns {@code value.longValue()}, rejecting a {@code Number} other than
     * {@code Byte}, {@code Short}, {@code Integer} or {@code Long} whose
     * {@code doubleValue()} is a different number: one with a fractional part,
     * or beyond a long.
     *
     * @throws IllegalArgumentException if {@code longValue()} is not the value
     */
    static long exactLong(Number value, ArrowType type) {
        long number = value.longValue();
        boolean boxed = value instanceof Byte || value instanceof Short || value instanceof Integer
                || value instanceof Long;
        if (!boxed && value.doubleValue() != (double) number) {
            throw new IllegalArgumentException("Parameter " + value + " (" + value.getClass().getTypeName()
                    + ") is not a whole number a long holds, so it cannot be bound as " + type
                    + ": pass a long, a BigInteger or a BigDecimal");
        }
        return number;
    }

    /**
     * Returns {@code value.longValue()} for an unsigned 64-bit type, where a
     * value of 2^63 or more is held in the sign bit, as
     * {@code Long.toUnsignedString} reads it.
     *
     * @throws IllegalArgumentException if {@code longValue()} is not the value
     */
    static long exactUnsignedLong(Number value, ArrowType type) {
        long number = value.longValue();
        if (number < 0 && !(value instanceof Long)
                && value.doubleValue() == new BigInteger(Long.toUnsignedString(number)).doubleValue()) {
            return number;
        }
        return exactLong(value, type);
    }

    /**
     * Returns the low 64 bits of a {@code BigInteger} parameter, which for an
     * unsigned 64-bit type are its value.
     *
     * @throws IllegalArgumentException if the value is outside {@code min..max}
     */
    static long bigIntegerInRange(BigInteger value, BigInteger min, BigInteger max, ArrowType type) {
        if (value.compareTo(min) < 0 || value.compareTo(max) > 0) {
            throw new IllegalArgumentException("Integer parameter " + value + " is out of range for " + type
                    + " (" + min + " to " + max + ")");
        }
        return value.longValue();
    }

    private static boolean isNonIntegerNumber(Object value) {
        return value instanceof Float || value instanceof Double || value instanceof BigDecimal;
    }

    /**
     * Returns the low 64 bits of a {@code Float}, {@code Double} or
     * {@code BigDecimal} parameter bound as an integer.
     *
     * @throws IllegalArgumentException if the value is NaN, infinite, outside
     *                                  {@code min..max}, or has a fractional
     *                                  part
     */
    static long wholeNumberInRange(Number value, BigInteger min, BigInteger max, ArrowType type) {
        BigDecimal decimal;
        try {
            decimal = value instanceof BigDecimal ? (BigDecimal) value : new BigDecimal(value.doubleValue());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(
                    "Parameter " + value + " is not a finite number, so it cannot be bound as " + type, e);
        }
        if (decimal.compareTo(new BigDecimal(min)) < 0 || decimal.compareTo(new BigDecimal(max)) > 0) {
            throw new IllegalArgumentException("Integer parameter " + value + " is out of range for " + type
                    + " (" + min + " to " + max + ")");
        }
        if (decimal.signum() == 0) {
            return 0;
        }
        // At or past its precision, the scale puts the value below 1, and
        // toBigIntegerExact would build 10^scale to find that out.
        if (decimal.scale() < decimal.precision()) {
            try {
                return decimal.toBigIntegerExact().longValue();
            } catch (ArithmeticException e) {
                // has a fractional part
            }
        }
        throw new IllegalArgumentException(
                "Parameter " + value + " has a fractional part, so it cannot be bound as " + type);
    }

    /**
     * Returns the text of a value bound as an Arrow string.
     *
     * @throws IllegalArgumentException if the value is an array or its class
     *                                  inherits {@link Object#toString()}, whose
     *                                  result is a class name and an identity
     *                                  hash
     */
    static String textOf(Object value, ArrowType type) {
        if (value instanceof CharSequence) {
            return value.toString();
        }
        Class<?> valueClass = value.getClass();
        if (valueClass.isArray()) {
            String hint = value instanceof byte[]
                    ? "Decode it with new String(bytes, StandardCharsets.UTF_8), or bind the bytes with Param.binary"
                    : "Bind one string";
            throw new IllegalArgumentException("A " + valueClass.getSimpleName() + " parameter has no text to bind as "
                    + type + ". " + hint + ".");
        }
        try {
            if (valueClass.getMethod("toString").getDeclaringClass() == Object.class) {
                throw new IllegalArgumentException("A " + valueClass.getName() + " parameter has no text to bind as "
                        + type + ": the class does not override toString(). Bind a string.");
            }
        } catch (NoSuchMethodException e) {
            throw new IllegalStateException(e);
        }
        return value.toString();
    }

    /**
     * Encodes a string parameter as UTF-8.
     *
     * @throws IllegalArgumentException if the string has an unpaired
     *                                  surrogate, which {@code getBytes} would
     *                                  replace with {@code ?}
     */
    static byte[] utf8(String text) {
        try {
            java.nio.ByteBuffer encoded = StandardCharsets.UTF_8.newEncoder()
                    .encode(java.nio.CharBuffer.wrap(text));
            byte[] bytes = new byte[encoded.remaining()];
            encoded.get(bytes);
            return bytes;
        } catch (java.nio.charset.CharacterCodingException e) {
            throw new IllegalArgumentException(
                    "String parameter is not valid Unicode (it contains an unpaired surrogate)", e);
        }
    }

    /**
     * Returns {@code converted}, the value of {@code value} in a float type,
     * rejecting a finite number that the conversion turned into an infinity.
     *
     * @throws IllegalArgumentException if a finite value is beyond the type's
     *                                  largest finite number
     */
    static double finiteStaysFinite(Number value, double converted, ArrowType type) {
        if (!Double.isInfinite(converted)) {
            return converted;
        }
        boolean finite = value instanceof BigDecimal || value instanceof BigInteger
                || !Double.isInfinite(value.doubleValue());
        if (finite) {
            double max = ((ArrowType.FloatingPoint) type).getPrecision() == FloatingPointPrecision.SINGLE
                    ? Float.MAX_VALUE
                    : Double.MAX_VALUE;
            throw new IllegalArgumentException("Floating point parameter " + value + " is out of range for " + type
                    + " (" + -max + " to " + max + ")");
        }
        return converted;
    }

    /**
     * Rescales {@code value} to a decimal column's scale without rounding, so
     * {@code Param.decimal128(new BigDecimal("1.5"), 10, 2)} binds 1.50 and
     * {@code new BigDecimal("1E+2")} binds 100. Arrow requires the value's
     * scale to equal the column's exactly.
     *
     * @throws IllegalArgumentException if the value has more fractional digits
     *                                  than the scale, or more digits than the
     *                                  precision
     */
    static BigDecimal fitDecimal(BigDecimal value, int precision, int scale) {
        if (value.signum() != 0 && scale > value.scale()) {
            long needed = (long) value.precision() - value.scale() + scale;
            if (needed > precision) {
                throw new IllegalArgumentException(
                        "Decimal parameter " + value + " does not fit decimal(" + precision + ", "
                                + scale + "): it needs " + needed + " digits");
            }
        }
        if (value.signum() != 0 && (long) value.scale() - scale >= value.precision()) {
            throw new IllegalArgumentException(
                    "Decimal parameter " + value + " has more fractional digits than the scale "
                            + scale + " of decimal(" + precision + ", " + scale + ")");
        }
        BigDecimal rescaled;
        try {
            rescaled = value.setScale(scale, RoundingMode.UNNECESSARY);
        } catch (ArithmeticException e) {
            throw new IllegalArgumentException(
                    "Decimal parameter " + value + " has more fractional digits than the scale "
                            + scale + " of decimal(" + precision + ", " + scale + ")",
                    e);
        }
        if (rescaled.precision() > precision) {
            throw new IllegalArgumentException(
                    "Decimal parameter " + value + " does not fit decimal(" + precision + ", "
                            + scale + "): it needs " + rescaled.precision() + " digits");
        }
        return rescaled;
    }

    /**
     * Converts a temporal value to an Arrow timestamp value in {@code unit}.
     *
     * <ul>
     * <li>{@link Instant}, {@link OffsetDateTime}, {@link ZonedDateTime}: the
     * instant is encoded as-is (Arrow stores UTC epoch values for every
     * timestamp type).</li>
     * <li>{@link LocalDateTime}: interpreted as wall-clock time in the vector's
     * timezone (UTC when the type has no timezone).</li>
     * <li>{@link java.sql.Timestamp}: its instant for a timezone-aware type, its
     * {@code toLocalDateTime()} wall clock for a naive type.</li>
     * </ul>
     *
     * @throws IllegalArgumentException if the value does not fit in a signed
     *                                  64-bit count of {@code unit}
     */
    static long toEpochValue(Object value, TimeUnit unit, String timezone) {
        if (timezone != null && timezone.isEmpty()) {
            timezone = null; // Arrow treats an empty timezone as "no timezone"
        }
        Instant instant;
        if (value instanceof Instant) {
            instant = (Instant) value;
        } else if (value instanceof OffsetDateTime) {
            instant = ((OffsetDateTime) value).toInstant();
        } else if (value instanceof ZonedDateTime) {
            instant = ((ZonedDateTime) value).toInstant();
        } else if (value instanceof java.sql.Timestamp) {
            java.sql.Timestamp ts = (java.sql.Timestamp) value;
            instant = timezone == null ? ts.toLocalDateTime().toInstant(ZoneOffset.UTC) : ts.toInstant();
        } else if (value instanceof LocalDateTime) {
            LocalDateTime ldt = (LocalDateTime) value;
            instant = timezone == null ? ldt.toInstant(ZoneOffset.UTC) : ldt.atZone(Param.parseZone(timezone)).toInstant();
        } else {
            throw new ClassCastException(value.getClass().getName());
        }
        long seconds = instant.getEpochSecond();
        long nanos = instant.getNano(); // always 0..999_999_999
        if (seconds < 0 && nanos > 0) {
            // Borrow one second so seconds * factor cannot overflow at the
            // negative edge of the range (e.g. the minimum nanosecond value).
            seconds += 1;
            nanos -= 1_000_000_000L;
        }
        try {
            switch (unit) {
                case SECOND:
                    return nanos < 0 ? seconds - 1 : seconds;
                case MILLISECOND:
                    return Math.addExact(Math.multiplyExact(seconds, 1_000L), Math.floorDiv(nanos, 1_000_000L));
                case MICROSECOND:
                    return Math.addExact(Math.multiplyExact(seconds, 1_000_000L), Math.floorDiv(nanos, 1_000L));
                case NANOSECOND:
                    return Math.addExact(Math.multiplyExact(seconds, 1_000_000_000L), nanos);
                default:
                    throw new IllegalArgumentException("Unsupported timestamp unit: " + unit);
            }
        } catch (ArithmeticException e) {
            throw new IllegalArgumentException("Timestamp " + value + " is out of range for unit " + unit
                    + (unit == TimeUnit.NANOSECOND
                            ? " (nanosecond timestamps cover 1677-09-21T00:12:43.145224192Z to 2262-04-11T23:47:16.854775807Z)"
                            : ""),
                    e);
        }
    }

    private static final long MILLIS_PER_DAY = 86_400_000L;

    /**
     * Converts a date to its count of {@code unit} since the Unix epoch: days
     * for a date32, milliseconds for a date64.
     *
     * @throws IllegalArgumentException if the date does not fit in a signed
     *                                  32-bit count of days, or a signed
     *                                  64-bit count of milliseconds
     */
    static long toDateValue(LocalDate date, DateUnit unit) {
        try {
            return unit == DateUnit.DAY
                    ? Math.toIntExact(date.toEpochDay())
                    : Math.multiplyExact(date.toEpochDay(), MILLIS_PER_DAY);
        } catch (ArithmeticException e) {
            throw new IllegalArgumentException("Date " + date + " is out of range for "
                    + (unit == DateUnit.DAY
                            ? "a date32 (-5877641-06-23 to +5881580-07-11)"
                            : "a date64 (about 292 million years either side of 1970)"),
                    e);
        }
    }

    /**
     * Converts a duration to its count of {@code unit}. Works from whole
     * seconds, so a duration that fits the unit is never routed through
     * nanoseconds, which cover only about 292 years. A part finer than the
     * unit is dropped toward zero, except that {@code SECOND} keeps
     * {@link Duration#getSeconds()}, which rounds a negative duration down.
     *
     * @throws IllegalArgumentException if the duration does not fit in a
     *                                  64-bit count of {@code unit}
     */
    static long toDurationValue(Duration duration, TimeUnit unit) {
        long seconds = duration.getSeconds();
        long nanos = duration.getNano(); // always 0..999_999_999
        if (seconds < 0 && nanos > 0) {
            // Borrow one second so both parts carry the same sign: the
            // division below then truncates toward zero, and the most
            // negative values do not overflow early.
            seconds += 1;
            nanos -= 1_000_000_000L;
        }
        try {
            switch (unit) {
                case SECOND:
                    return duration.getSeconds();
                case MILLISECOND:
                    return Math.addExact(Math.multiplyExact(seconds, 1_000L), nanos / 1_000_000L);
                case NANOSECOND:
                    return Math.addExact(Math.multiplyExact(seconds, 1_000_000_000L), nanos);
                case MICROSECOND:
                default:
                    return Math.addExact(Math.multiplyExact(seconds, 1_000_000L), nanos / 1_000L);
            }
        } catch (ArithmeticException e) {
            throw new IllegalArgumentException("Duration " + duration + " is out of range for unit " + unit
                    + (unit == TimeUnit.NANOSECOND
                            ? " (nanosecond durations cover about 292 years either side of zero)"
                            : ""),
                    e);
        }
    }

    /**
     * Checks whether the Spice runtime is healthy by calling {@code /health}.
     *
     * <p>
     * This is an unauthenticated liveness probe: it reports that the runtime is
     * up, not that it is finished loading. Use {@link #isReady()} before issuing
     * queries.
     *
     * <p>
     * Returns false rather than throwing when the runtime is unreachable, so it
     * can be polled directly in a loop.
     *
     * @return true if the runtime reports healthy
     */
    public boolean isHealthy() {
        return probe("/health", "ok", false);
    }

    /**
     * Checks whether the Spice runtime is ready to accept queries by calling
     * {@code /v1/ready}.
     *
     * <p>
     * The runtime becomes ready once its datasets have loaded, so this returns
     * false for a period after {@link #isHealthy()} first returns true. When an
     * API key is configured it is sent, which Spice.ai Cloud requires.
     *
     * <p>
     * Returns false rather than throwing when the runtime is unreachable, so it
     * can be polled directly in a loop.
     *
     * @return true if the runtime reports ready
     */
    public boolean isReady() {
        return probe("/v1/ready", "ready", true);
    }

    /**
     * Sends a GET to a runtime probe endpoint and reports whether it succeeded.
     *
     * @param path         the endpoint path
     * @param expectedBody the token the body must contain
     * @param authenticate whether to send the API key, when one is configured
     * @return true if the runtime returned 200 with the expected body
     */
    private boolean probe(String path, String expectedBody, boolean authenticate) {
        try {
            HttpRequest request = buildProbeRequest(this.httpAddress, path,
                    authenticate ? this.apiKey : null, userAgentString());

            HttpResponse<String> response = httpClient().send(request,
                    HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                logger.debug("Probe {} returned status {}", path, response.statusCode());
                return false;
            }

            // Compare the whole trimmed body, not a substring: "not ready"
            // contains "ready", so a substring test reports a loading runtime as
            // ready. These endpoints return a single token.
            String body = response.body();
            return body != null && body.trim().equalsIgnoreCase(expectedBody);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            logger.debug("Probe {} interrupted", path);
            return false;
        } catch (Exception err) {
            logger.debug("Probe {} failed: {}", path, err.getMessage());
            return false;
        }
    }

    private String userAgentString() {
        return Strings.isNullOrEmpty(userAgent) ? Config.getUserAgent() : userAgent + " " + Config.getUserAgent();
    }

    /**
     * Builds a GET request against a runtime endpoint.
     *
     * @param httpAddress the runtime's HTTP address
     * @param path        the endpoint path
     * @param apiKey      the API key to send, or null to send none
     * @return the request
     * @throws URISyntaxException if the resulting URI is malformed
     */
    static HttpRequest buildProbeRequest(URI httpAddress, String path, String apiKey)
            throws URISyntaxException {
        return buildProbeRequest(httpAddress, path, apiKey, Config.getUserAgent());
    }

    /**
     * Returns the URI of a runtime endpoint: the HTTP address, with any path it
     * carries, followed by {@code path}.
     */
    static URI endpoint(URI httpAddress, String path) throws URISyntaxException {
        if (httpAddress.getScheme() == null || httpAddress.getHost() == null) {
            throw new URISyntaxException(httpAddress.toString(), "The HTTP address needs a scheme and a host");
        }
        String prefix = httpAddress.getRawPath() == null ? "" : httpAddress.getRawPath().replaceAll("/+$", "");
        return new URI(httpAddress.getScheme() + "://" + httpAddress.getRawAuthority() + prefix
                + (path.startsWith("/") ? path : "/" + path));
    }

    static HttpRequest buildProbeRequest(URI httpAddress, String path, String apiKey, String userAgent)
            throws URISyntaxException {
        URI uri = endpoint(httpAddress, path);

        HttpRequest.Builder builder = HttpRequest.newBuilder()
                .uri(uri)
                .timeout(HTTP_REQUEST_TIMEOUT)
                .header("User-Agent", userAgent)
                .header("X-Spice-User-Agent", Config.getUserAgent())
                .GET();

        if (!Strings.isNullOrEmpty(apiKey)) {
            builder = builder.header("X-API-Key", apiKey);
        }

        return builder.build();
    }

    /**
     * Returns the status of each runtime connection by calling
     * {@code /v1/status}.
     *
     * <p>
     * The runtime reports one {@link ConnectionDetails} per connection —
     * {@code http}, {@code flight}, {@code metrics}, and
     * {@code opentelemetry} — naming which component is not ready and where it is
     * bound. That makes it strictly more informative than the boolean
     * {@link #isReady()}.
     *
     * @return the status of each runtime connection
     * @throws ExecutionException if the runtime is unreachable or returns an
     *                            unexpected response
     */
    public List<ConnectionDetails> runtimeStatus() throws ExecutionException {
        logger.debug("Fetching runtime status");
        try {
            HttpRequest request = buildProbeRequest(this.httpAddress, "/v1/status", this.apiKey, userAgentString());

            HttpResponse<String> response = httpClient().send(request,
                    HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                logger.error("Runtime status failed - statusCode={}, response={}", response.statusCode(),
                        response.body());
                throw new ExecutionException(
                        String.format("Failed to fetch runtime status. Status Code: %d, Response: %s",
                                response.statusCode(),
                                response.body()),
                        null);
            }

            return parseRuntimeStatus(response.body());
        } catch (ExecutionException e) {
            // no need to wrap ExecutionException
            throw e;
        } catch (ConnectException err) {
            logger.error("Cannot connect to Spice runtime at {}: {}", this.httpAddress, err.getMessage());
            throw new ExecutionException(
                    String.format("The Spice runtime is unavailable at %s. Is it running?", this.httpAddress), err);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new ExecutionException("Interrupted while fetching runtime status", err);
        } catch (Exception err) {
            logger.error("Runtime status failed: {}", err.getMessage());
            throw new ExecutionException("Failed to fetch runtime status due to error: " + err.toString(), err);
        }
    }

    /**
     * Parses the {@code /v1/status} response body.
     *
     * @param body the JSON array the runtime returned
     * @return the parsed connection details
     * @throws ExecutionException if the body is not a JSON array
     */
    static List<ConnectionDetails> parseRuntimeStatus(String body) throws ExecutionException {
        JsonElement root;
        try {
            root = JsonParser.parseString(body == null ? "" : body);
        } catch (JsonSyntaxException err) {
            throw new ExecutionException("The runtime returned a malformed status response", err);
        }

        if (root == null || !root.isJsonArray()) {
            throw new ExecutionException("The runtime returned an unexpected status response", null);
        }

        List<ConnectionDetails> details = new ArrayList<>();
        for (JsonElement element : root.getAsJsonArray()) {
            if (!element.isJsonObject()) {
                continue;
            }
            JsonObject object = element.getAsJsonObject();
            details.add(new ConnectionDetails(
                    optionalString(object, "name"),
                    optionalString(object, "endpoint"),
                    optionalString(object, "status")));
        }
        return details;
    }

    /**
     * Reads a string member, tolerating absent or null members.
     *
     * @param object the object to read from
     * @param member the member name
     * @return the string value, or null when absent
     */
    private static String optionalString(JsonObject object, String member) {
        JsonElement element = object.get(member);
        if (element == null || element.isJsonNull() || !element.isJsonPrimitive()) {
            return null;
        }
        return element.getAsString();
    }

    /**
     * Finds documents similar to {@code request}'s text by calling the
     * runtime's {@code /v1/search} endpoint.
     *
     * <p>
     * This runs against datasets that have an embedding column and a loaded
     * embedding model. See
     * <a href="https://docs.spice.ai/features/search-and-retrieval">the
     * search and retrieval docs</a> for how to configure them.
     *
     * @param request the search request
     * @return the search response
     * @throws ExecutionException if there is an error performing the search
     */
    public SearchResponse search(SearchRequest request) throws ExecutionException {
        if (request == null) {
            throw new IllegalArgumentException("No search request provided");
        }
        if (Strings.isNullOrEmpty(request.getText())) {
            throw new IllegalArgumentException("SearchRequest.text is required and must be a non-empty string");
        }
        if (request.getLimit() != null && request.getLimit() < 1) {
            throw new IllegalArgumentException("SearchRequest.limit must be greater than 0, got " + request.getLimit());
        }

        logger.debug("Performing search: {}", request.getText());
        try {
            URI uri = endpoint(this.httpAddress, "/v1/search");
            HttpRequest.Builder builder = HttpRequest.newBuilder()
                    .uri(uri)
                    .timeout(HTTP_REQUEST_TIMEOUT)
                    .header("Content-Type", "application/json")
                    .header("User-Agent", userAgentString())
                    .header("X-Spice-User-Agent", Config.getUserAgent());
            if (!Strings.isNullOrEmpty(this.apiKey)) {
                builder = builder.header("X-API-Key", this.apiKey);
            }
            builder = builder.POST(HttpRequest.BodyPublishers.ofString(GSON.toJson(request)));

            HttpRequest httpRequest = builder.build();
            HttpResponse<String> response = httpClient().send(httpRequest, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                logger.error("Search failed - statusCode={}, response={}", response.statusCode(), response.body());
                // The runtime explains search failures in a plain-text body (e.g. "No data
                // sources provided"); surface it rather than only the status code.
                throw new ExecutionException(
                        String.format("Failed to perform search. Status Code: %d, Response: %s",
                                response.statusCode(), response.body()),
                        null);
            }

            try {
                return SearchResponse.fromJson(GSON, response.body());
            } catch (JsonParseException e) {
                throw new ExecutionException(
                        "The runtime returned a malformed search response: " + e.getMessage(), e);
            }
        } catch (ExecutionException e) {
            // no need to wrap ExecutionException
            throw e;
        } catch (ConnectException err) {
            logger.error("Cannot connect to Spice runtime at {}: {}", this.httpAddress, err.getMessage());
            throw new ExecutionException(
                    String.format("The Spice runtime is unavailable at %s. Is it running?", this.httpAddress), err);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new ExecutionException("Interrupted while performing search", err);
        } catch (Exception err) {
            logger.error("Search failed: {}", err.getMessage());
            throw new ExecutionException("Failed to perform search due to error: " + err.toString(), err);
        }
    }

    /**
     * Refreshes an accelerated dataset using the configured dataset acceleration
     * settings
     *
     * @param dataset the name of the dataset to refresh
     * @throws ExecutionException if there is an error refreshing the dataset
     */
    public void refreshDataset(String dataset) throws ExecutionException {
        if (Strings.isNullOrEmpty(dataset)) {
            throw new IllegalArgumentException("No dataset name provided");
        }

        refreshDataset(dataset, null);
    }

    /**
     * Refreshes an accelerated dataset using the configured dataset acceleration
     * settings
     *
     * @param dataset        the name of the dataset to refresh
     * @param refreshOptions the refresh options to use when refreshing the dataset
     * @throws ExecutionException if there is an error refreshing the dataset
     * @throws IllegalArgumentException if dataset is empty, {@code .} or
     *                                  {@code ..}, contains {@code /},
     *                                  {@code \} or {@code %}, or is not
     *                                  valid Unicode
     */
    public void refreshDataset(String dataset, RefreshOptions refreshOptions) throws ExecutionException {
        if (Strings.isNullOrEmpty(dataset)) {
            throw new IllegalArgumentException("No dataset name provided");
        }
        // dataset is caller input placed in the request path: encode it as exactly
        // one segment so it cannot redirect this authenticated request elsewhere.
        String datasetSegment = encodePathSegment(dataset);

        logger.debug("Refreshing dataset: {}", dataset);
        try {
            HttpRequest.Builder builder = HttpRequest.newBuilder()
                    .uri(endpoint(this.httpAddress, "/v1/datasets/" + datasetSegment + "/acceleration/refresh"))
                    .timeout(HTTP_REQUEST_TIMEOUT)
                    .header("Content-Type", "application/json")
                    .header("User-Agent", userAgentString())
                    .header("X-Spice-User-Agent", Config.getUserAgent());
            if (!Strings.isNullOrEmpty(this.apiKey)) {
                builder = builder.header("X-API-Key", this.apiKey);
            }

            if (refreshOptions != null) {
                String json = GSON.toJson(refreshOptions);
                builder = builder.POST(HttpRequest.BodyPublishers.ofString(json));
            } else {
                builder = builder.POST(HttpRequest.BodyPublishers.ofString("{}"));
            }

            HttpRequest request = builder.build();
            HttpResponse<String> response = httpClient().send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 201) {
                logger.error("Dataset refresh failed - dataset={}, statusCode={}, response={}", dataset,
                        response.statusCode(), response.body());
                throw new ExecutionException(
                        String.format("Failed to trigger dataset refresh. Status Code: %d, Response: %s",
                                response.statusCode(),
                                response.body()),
                        null);
            }
            logger.debug("Dataset refresh triggered successfully: {}", dataset);
        } catch (ExecutionException e) {
            // no need to wrap ExecutionException
            throw e;
        } catch (ConnectException err) {
            logger.error("Cannot connect to Spice runtime at {}: {}", this.httpAddress, err.getMessage());
            throw new ExecutionException(
                    String.format("The Spice runtime is unavailable at %s. Is it running?", this.httpAddress), err);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new ExecutionException("Interrupted while refreshing dataset", err);
        } catch (Exception err) {
            logger.error("Dataset refresh failed: {}", err.getMessage());
            throw new ExecutionException("Failed to trigger dataset refresh due to error: " + err.toString(), err);
        }
    }

    /**
     * Submits {@code sql} to the Spice runtime for asynchronous execution and
     * returns a handle for polling status and retrieving results.
     *
     * <p>
     * Async queries require the runtime to be running in distributed/scheduler
     * mode ({@code spiced --role scheduler} with
     * {@code runtime.scheduler.state_location} configured); otherwise the
     * runtime reports an error indicating async queries are only available in
     * cluster mode.
     *
     * <p>
     * Use {@link #sql(String)} for the normal synchronous, streaming query
     * path.
     *
     * @param sql the SQL query to submit
     * @return a handle to the submitted query
     * @throws ExecutionException if the query could not be submitted
     */
    public AsyncQuery query(String sql) throws ExecutionException {
        return submitAsyncQuery(sql, null);
    }

    /**
     * Submits a parameterized query for asynchronous execution. Parameters are
     * bound positionally ($1, $2, ...) and sent to the runtime as a JSON array,
     * so each parameter must be a value Gson writes as a JSON string, number,
     * boolean or null: the runtime binds nothing else. A {@link Param} is sent
     * as the value it holds, without its Arrow type. This bypasses the
     * Arrow-typed parameter binding {@link #sqlWithParams(String, Object...)}
     * uses, so temporal and decimal types are not given special handling here.
     *
     * <p>
     * Use {@link #sqlWithParams(String, Object...)} for the normal
     * synchronous, streaming parameterized query path.
     *
     * @param sql    the SQL query with positional parameter placeholders ($1, $2,
     *               etc.)
     * @param params the parameter values
     * @return a handle to the submitted query
     * @throws ExecutionException       if the query could not be submitted
     * @throws IllegalArgumentException if a parameter cannot be written as a
     *                                  JSON string, number, boolean or null,
     *                                  such as a list, an array, a map, NaN or
     *                                  an infinity
     */
    public AsyncQuery queryWithParams(String sql, Object... params) throws ExecutionException {
        return submitAsyncQuery(sql, (params != null && params.length > 0) ? params : null);
    }

    private AsyncQuery submitAsyncQuery(String sql, Object[] params) throws ExecutionException {
        if (Strings.isNullOrEmpty(sql)) {
            throw new IllegalArgumentException("No SQL query provided");
        }
        if (closed) {
            throw new IllegalStateException("Cannot query with a closed SpiceClient");
        }

        JsonObject request = new JsonObject();
        request.addProperty("sql", sql);
        if (params != null) {
            request.add("parameters", asyncQueryParameters(params));
        }

        logger.debug("Submitting async query: {}", sql);
        byte[] body = doFlightAction(ACTION_SUBMIT_ASYNC_QUERY, request);
        JsonObject response = parseAsyncActionResponse(body, "submit async query response");
        String queryId = optionalString(response, "query_id");
        if (Strings.isNullOrEmpty(queryId)) {
            throw new ExecutionException("The runtime did not return a query_id for the submitted async query", null);
        }
        QueryStatus status = QueryStatus.fromWireValue(optionalString(response, "status"));
        logger.debug("Async query submitted: queryId={}, status={}", queryId, status);
        return new AsyncQuery(this, queryId, status);
    }

    private static JsonArray asyncQueryParameters(Object[] params) {
        JsonArray values = new JsonArray(params.length);
        for (int i = 0; i < params.length; i++) {
            Object value = params[i] instanceof Param ? ((Param) params[i]).getValue() : params[i];
            String described = "Parameter $" + (i + 1) + " ("
                    + (value == null ? "null" : value.getClass().getSimpleName()) + ")";
            JsonElement encoded;
            try {
                encoded = GSON.toJsonTree(value);
            } catch (RuntimeException e) {
                throw new IllegalArgumentException(
                        described + " cannot be sent with an async query: " + e.getMessage(), e);
            }
            if (encoded.isJsonArray() || encoded.isJsonObject()) {
                throw new IllegalArgumentException(described + " is written as a JSON "
                        + (encoded.isJsonArray() ? "array" : "object")
                        + ", and an async query binds only a string, a number, a boolean or null");
            }
            values.add(encoded);
        }
        return values;
    }

    /**
     * Fetches the current status (and, when terminal, error/result metadata) of
     * an async query. Package-private: called by {@link AsyncQuery}.
     */
    JsonObject asyncQueryStatus(String queryId) throws ExecutionException {
        return asyncQueryStatus(queryId, null);
    }

    /**
     * Fetches the current status of an async query, bounding the RPC to
     * {@code perCallTimeout} when given. Package-private: called by
     * {@link AsyncQuery#waitForCompletion(java.time.Duration)} so a stalled
     * poll cannot outlive the caller's remaining wait budget.
     */
    JsonObject asyncQueryStatus(String queryId, java.time.Duration perCallTimeout) throws ExecutionException {
        JsonObject request = new JsonObject();
        request.addProperty("query_id", queryId);
        byte[] body = doFlightAction(ACTION_GET_ASYNC_QUERY_STATUS, request, false, perCallTimeout);
        return parseAsyncActionResponse(body, "async query status response");
    }

    /**
     * Requests cancellation of an async query. Package-private: called by
     * {@link AsyncQuery}.
     */
    JsonObject asyncQueryCancel(String queryId) throws ExecutionException {
        JsonObject request = new JsonObject();
        request.addProperty("query_id", queryId);
        byte[] body = doFlightAction(ACTION_CANCEL_ASYNC_QUERY, request);
        return parseAsyncActionResponse(body, "cancel async query response");
    }

    /**
     * Fetches one chunk of an async query's results as a self-contained Arrow
     * IPC stream. Package-private: called by {@link AsyncQueryResultReader}.
     */
    byte[] asyncQueryResultChunk(String queryId, int chunkIndex) throws ExecutionException {
        JsonObject request = new JsonObject();
        request.addProperty("query_id", queryId);
        request.addProperty("chunk_index", chunkIndex);
        // Result downloads are not bounded by the planning/query timeout baked
        // into callOptions (see SpiceClientBuilder's withQueryTimeout docs) —
        // use the auth-only streamOptions, matching how the sync query path
        // downloads results.
        return doFlightAction(ACTION_GET_ASYNC_QUERY_RESULT, request, true);
    }

    /**
     * The buffer allocator backing this client's Flight channels.
     * Package-private: used by {@link AsyncQueryResultReader} to decode result
     * chunks with the same allocator as the rest of the client.
     */
    BufferAllocator allocator() {
        return this.allocator;
    }

    private static JsonObject parseAsyncActionResponse(byte[] body, String description) throws ExecutionException {
        try {
            JsonElement root = JsonParser.parseString(body == null ? "" : new String(body, java.nio.charset.StandardCharsets.UTF_8));
            if (root == null || !root.isJsonObject()) {
                throw new ExecutionException("The runtime returned an unexpected " + description, null);
            }
            return root.getAsJsonObject();
        } catch (JsonSyntaxException e) {
            throw new ExecutionException("The runtime returned a malformed " + description, e);
        }
    }

    /**
     * Lists the synchronous queries currently running on the runtime by calling
     * {@code GET /v1/sql/active}.
     *
     * <p>
     * Synchronous queries are the ones started by {@link #sql(String)},
     * {@link #sqlWithParams(String, Object...)}, or issued directly over Flight
     * SQL, HTTP, NSQL, or Search. The runtime does not return a query's ID to the
     * client that submitted it, so this is the only way to discover the ID that
     * {@link #cancelActiveQuery(String)} needs.
     *
     * <p>
     * Results are scoped to the authenticated principal — an API key or client
     * certificate — not to this {@code SpiceClient}: every client presenting the
     * same credential lists the same queries. Results also cover only the one
     * runtime instance this client's HTTP endpoint reaches, which behind a load
     * balancer may not be the instance that received a particular query.
     *
     * <p>
     * Runtime releases up to and including v2.1.5 do not scope this endpoint at
     * all: on those versions, every caller sees every query regardless of
     * credential.
     *
     * @return the currently running synchronous queries
     * @throws ExecutionException if the runtime is unreachable or returns an
     *                            unexpected response
     */
    public List<ActiveQuery> listActiveQueries() throws ExecutionException {
        logger.debug("Listing active queries");
        try {
            URI uri = endpoint(this.httpAddress, "/v1/sql/active");
            HttpRequest.Builder builder = HttpRequest.newBuilder()
                    .uri(uri)
                    // Bound the same way cancelActiveQuery and refreshDataset are, so a
                    // runtime that accepts the connection but never responds cannot hang
                    // this call forever.
                    .timeout(HTTP_REQUEST_TIMEOUT)
                    .header("User-Agent", userAgentString())
                    .header("X-Spice-User-Agent", Config.getUserAgent())
                    .GET();
            if (!Strings.isNullOrEmpty(this.apiKey)) {
                builder = builder.header("X-API-Key", this.apiKey);
            }
            HttpRequest request = builder.build();

            HttpResponse<String> response = httpClient().send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() == 403) {
                throw new ExecutionException(
                        "Failed to list active queries: the configured credentials do not allow listing queries, "
                                + "use credentials with write access",
                        null);
            }
            if (response.statusCode() != 200) {
                logger.error("Listing active queries failed - statusCode={}, response={}", response.statusCode(),
                        response.body());
                throw new ExecutionException(
                        String.format("Failed to list active queries. Status Code: %d, Response: %s",
                                response.statusCode(),
                                response.body()),
                        null);
            }

            return parseActiveQueries(response.body());
        } catch (ExecutionException e) {
            // no need to wrap ExecutionException
            throw e;
        } catch (ConnectException err) {
            logger.error("Cannot connect to Spice runtime at {}: {}", this.httpAddress, err.getMessage());
            throw new ExecutionException(
                    String.format("The Spice runtime is unavailable at %s. Is it running?", this.httpAddress), err);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new ExecutionException("Interrupted while listing active queries", err);
        } catch (Exception err) {
            logger.error("Listing active queries failed: {}", err.getMessage());
            throw new ExecutionException("Failed to list active queries due to error: " + err.toString(), err);
        }
    }

    /**
     * Parses the {@code /v1/sql/active} response body.
     *
     * @param body the JSON object the runtime returned
     * @return the parsed active queries, or an empty list when the body carries none
     * @throws ExecutionException if the body is not the expected shape
     */
    private static List<ActiveQuery> parseActiveQueries(String body) throws ExecutionException {
        JsonElement root;
        try {
            root = JsonParser.parseString(body == null ? "" : body);
        } catch (JsonSyntaxException err) {
            throw new ExecutionException("The runtime returned a malformed active-queries response", err);
        }
        if (root == null || !root.isJsonObject()) {
            throw new ExecutionException("The runtime returned an unexpected active-queries response", null);
        }
        // "queries" absent is treated as none, but present-and-wrong-shape is a
        // malformed response, not silently zero active queries.
        JsonElement queries = root.getAsJsonObject().get("queries");
        if (queries == null) {
            return Collections.emptyList();
        }
        if (!queries.isJsonArray()) {
            throw new ExecutionException("The runtime returned an unexpected active-queries response", null);
        }

        List<ActiveQuery> result = new ArrayList<>();
        for (JsonElement element : queries.getAsJsonArray()) {
            // A non-object entry (e.g. null) violates the endpoint's schema. Reject the
            // whole response rather than silently omitting it, which would otherwise tell
            // the caller a query isn't running when the response was simply malformed.
            if (!element.isJsonObject()) {
                throw new ExecutionException("The runtime returned an unexpected active-queries response", null);
            }
            result.add(GSON.fromJson(element, ActiveQuery.class));
        }
        return result;
    }

    /**
     * Cancels a running synchronous query by ID, by calling
     * {@code POST /v1/sql/{queryId}/cancel}.
     *
     * <p>
     * {@code queryId} comes from {@link #listActiveQueries()}. Cancellation is
     * scoped to the authenticated principal, not to this {@code SpiceClient}: any
     * client presenting the same credential can cancel the query, while an ID
     * outside that scope is reported as not found. Like
     * {@link #listActiveQueries()}, this reaches only the one runtime instance
     * this client's HTTP endpoint resolves to.
     *
     * <p>
     * Runtime releases up to and including v2.1.5 do not scope this endpoint at
     * all: on those versions, any known query ID can be cancelled regardless of
     * credential.
     *
     * @param queryId the ID of the query to cancel, from {@link #listActiveQueries()}
     * @throws ExecutionException if the runtime is unreachable or reports a failure
     */
    public void cancelActiveQuery(String queryId) throws ExecutionException {
        if (Strings.isNullOrEmpty(queryId)) {
            throw new IllegalArgumentException("queryId is required, use listActiveQueries() to find one");
        }
        // queryId is caller input that is spliced directly into the request path.
        // Requiring it to look exactly like a UUID rules out path-traversal
        // segments such as "." or ".." before the string is ever used, rather than
        // relying on escaping to neutralize them.
        if (!isUuid(queryId)) {
            throw new IllegalArgumentException(
                    "query ID \"" + queryId + "\" is not a valid UUID, use the queryId from listActiveQueries()");
        }

        logger.debug("Cancelling active query: {}", queryId);
        try {
            URI uri = endpoint(this.httpAddress, "/v1/sql/" + queryId + "/cancel");
            HttpRequest.Builder builder = HttpRequest.newBuilder()
                    .uri(uri)
                    .timeout(HTTP_REQUEST_TIMEOUT)
                    .header("Accept", "application/json")
                    .header("User-Agent", userAgentString())
                    .header("X-Spice-User-Agent", Config.getUserAgent())
                    .POST(HttpRequest.BodyPublishers.ofString("{}"));
            if (!Strings.isNullOrEmpty(this.apiKey)) {
                builder = builder.header("X-API-Key", this.apiKey);
            }

            HttpResponse<String> response = httpClient().send(builder.build(), HttpResponse.BodyHandlers.ofString());

            switch (response.statusCode()) {
                case 200:
                    logger.debug("Active query cancelled successfully: {}", queryId);
                    return;
                case 400:
                    throw new ExecutionException(
                            "query ID \"" + queryId + "\" is not a valid UUID, use the queryId from "
                                    + "listActiveQueries()",
                            null);
                case 403:
                    throw new ExecutionException(
                            "the configured credentials do not allow cancelling queries, "
                                    + "use credentials with write access",
                            null);
                case 404:
                    throw new ExecutionException(
                            "no active query \"" + queryId + "\" found: it may have already finished, "
                                    + "or it was submitted under a different API key",
                            null);
                default:
                    logger.error("Cancelling active query failed - queryId={}, statusCode={}, response={}", queryId,
                            response.statusCode(), response.body());
                    throw new ExecutionException(
                            String.format("Failed to cancel active query. Status Code: %d, Response: %s",
                                    response.statusCode(),
                                    response.body()),
                            null);
            }
        } catch (ExecutionException e) {
            // no need to wrap ExecutionException
            throw e;
        } catch (ConnectException err) {
            logger.error("Cannot connect to Spice runtime at {}: {}", this.httpAddress, err.getMessage());
            throw new ExecutionException(
                    String.format("The Spice runtime is unavailable at %s. Is it running?", this.httpAddress), err);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new ExecutionException("Interrupted while cancelling active query", err);
        } catch (Exception err) {
            logger.error("Cancelling active query failed: {}", err.getMessage());
            throw new ExecutionException("Failed to cancel active query due to error: " + err.toString(), err);
        }
    }

    /**
     * Performs a Flight {@code DoAction} with a JSON-encoded request body and
     * returns the concatenated {@code Result} bodies, wrapping any failure into
     * an {@link ExecutionException} (this file's convention for every public
     * method). On {@code UNAUTHENTICATED}, re-authenticates and retries the
     * action exactly once on the fresh channel — matching the automatic
     * re-handshake-and-retry behavior of the sync query paths — before giving
     * up. Does not retry on any other error (matching gospice's behavior, which
     * also does not retry {@code DoAction}); callers that need retries on
     * transient errors can call the {@code AsyncQuery} method again.
     */
    private byte[] doFlightAction(String actionType, JsonObject request) throws ExecutionException {
        return doFlightAction(actionType, request, false, null);
    }

    private byte[] doFlightAction(String actionType, JsonObject request, boolean useStreamOptions)
            throws ExecutionException {
        return doFlightAction(actionType, request, useStreamOptions, null);
    }

    private byte[] doFlightAction(String actionType, JsonObject request, boolean useStreamOptions,
            java.time.Duration perCallTimeout) throws ExecutionException {
        byte[] requestBody = GSON.toJson(request).getBytes(java.nio.charset.StandardCharsets.UTF_8);
        FlightChannel[] snapshot = currentChannels();
        try {
            return doFlightActionOnce(actionType, requestBody, snapshot, useStreamOptions, perCallTimeout);
        } catch (FlightRuntimeException e) {
            maybeRebuildOnAuthError(e, snapshot);
            if (e.status().code() == FlightStatusCode.UNAUTHENTICATED && usesHandshakeAuth()) {
                try {
                    FlightChannel[] rebuilt = currentChannels();
                    return doFlightActionOnce(actionType, requestBody, rebuilt, useStreamOptions, perCallTimeout);
                } catch (RuntimeException retryError) {
                    throw wrapFlightFailure(actionType, retryError, perCallTimeout);
                }
            }
            throw wrapFlightFailure(actionType, e, perCallTimeout);
        } catch (RuntimeException e) {
            throw wrapFlightFailure(actionType, e, perCallTimeout);
        }
    }

    /**
     * Wraps a failed Flight action into an {@link ExecutionException}, reporting
     * it as a timeout (rather than a generic transport failure) when
     * {@code perCallTimeout} was set and the RPC itself was the thing that
     * exceeded it — otherwise a caller bounding a poll to its remaining wait
     * budget (see {@link AsyncQuery#waitForCompletion(java.time.Duration)}) sees
     * a misleading "Failed to perform" error instead of a timeout.
     */
    private ExecutionException wrapFlightFailure(String actionType, RuntimeException e,
            java.time.Duration perCallTimeout) {
        if (perCallTimeout != null && e instanceof FlightRuntimeException
                && ((FlightRuntimeException) e).status().code() == FlightStatusCode.TIMED_OUT) {
            return new ExecutionException("Timed out waiting for a response to " + actionType, e);
        }
        return new ExecutionException("Failed to perform " + actionType + " due to error: " + e.toString(), e);
    }

    private byte[] doFlightActionOnce(String actionType, byte[] requestBody, FlightChannel[] snapshot,
            boolean useStreamOptions, java.time.Duration perCallTimeout) {
        FlightChannel channel = selectChannel(snapshot);
        CallOption[] baseOptions = useStreamOptions ? channel.streamOptions : channel.callOptions;
        CallOption[] options = baseOptions;
        if (perCallTimeout != null) {
            // Appended last so it overrides any queryTimeout already baked into
            // callOptions: the caller's remaining wait budget is a tighter,
            // more specific bound than the general planning-timeout default.
            // Rounded up rather than truncated, and floored at 1ms: Duration#toMillis()
            // truncates toward zero, so a sub-millisecond positive remainder would
            // otherwise become a 0ms timeout, which gRPC treats as "expire immediately"
            // rather than "no deadline", turning a live poll into a spurious failure.
            long timeoutMillis = Math.max(1, (perCallTimeout.toNanos() + 999_999) / 1_000_000);
            options = java.util.Arrays.copyOf(baseOptions, baseOptions.length + 1);
            options[baseOptions.length] = CallOptions.timeout(timeoutMillis,
                    java.util.concurrent.TimeUnit.MILLISECONDS);
        }
        Iterator<Result> results = channel.rawClient.doAction(new Action(actionType, requestBody), options);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        while (results.hasNext()) {
            byte[] resultBody = results.next().getBody();
            out.write(resultBody, 0, resultBody.length);
        }
        return out.toByteArray();
    }

    /**
     * Percent-encodes caller input for use as exactly one URL path segment, so
     * it cannot add segments, end the path ({@code ?}, {@code #}), or step to
     * another route ({@code .}, {@code ..}).
     *
     * <p>
     * Separators are rejected rather than encoded: a server or proxy that
     * decodes the path before routing turns {@code %2F} back into {@code /}.
     * {@code %} is rejected too, so a second decode cannot produce one.
     *
     * @param segment the raw segment value
     * @return the encoded segment
     * @throws IllegalArgumentException if segment is {@code .} or {@code ..},
     *                                  contains {@code /}, {@code \} or
     *                                  {@code %}, or is not valid Unicode
     */
    static String encodePathSegment(String segment) {
        if (".".equals(segment) || "..".equals(segment)) {
            throw new IllegalArgumentException("\"" + segment + "\" is not a valid name");
        }
        if (segment.indexOf('/') >= 0 || segment.indexOf('\\') >= 0 || segment.indexOf('%') >= 0) {
            throw new IllegalArgumentException(
                    "\"" + segment + "\" is not a valid name: '/', '\\' and '%' are not allowed");
        }
        // An unpaired surrogate has no UTF-8 encoding, and URLEncoder would silently
        // send '?' in its place, naming a different dataset.
        if (!StandardCharsets.UTF_8.newEncoder().canEncode(segment)) {
            throw new IllegalArgumentException("Name is not valid Unicode (it contains an unpaired surrogate)");
        }
        // URLEncoder targets form bodies, where a space becomes "+"; a path needs
        // %20. A literal "+" is already encoded as %2B, so only spaces change here.
        return URLEncoder.encode(segment, StandardCharsets.UTF_8).replace("+", "%20");
    }

    /**
     * Reports whether {@code value} has the canonical UUID shape: 36 characters,
     * hexadecimal digits throughout except literal {@code -} at positions 8, 13,
     * 18, and 23.
     *
     * @param value the string to check
     * @return true if value is shaped like a UUID
     */
    private static boolean isUuid(String value) {
        if (value.length() != 36) {
            return false;
        }
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            if (i == 8 || i == 13 || i == 18 || i == 23) {
                if (c != '-') {
                    return false;
                }
                continue;
            }
            boolean isHex = (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F');
            if (!isHex) {
                return false;
            }
        }
        return true;
    }

    // Without this Accept header, /v1/nsql returns a bare array of rows and
    // drops the generated SQL.
    private static final String NSQL_JSON_MEDIA_TYPE = "application/vnd.spiceai.nsql.v1+json";
    // Asks the runtime to generate SQL without executing it.
    private static final String NSQL_SQL_MEDIA_TYPE = "application/sql";

    /**
     * Answers {@code request}'s query by having the runtime's configured LLM
     * generate SQL, then running it.
     *
     * <p>
     * The generated SQL is returned in {@link NsqlResponse#getSql()}. The
     * runtime executes it read-only and retries generation when the query
     * fails to run, so a returned error means generation or execution failed
     * repeatedly.
     *
     * <p>
     * Nsql requires an LLM model in the Spicepod. See
     * <a href="https://docs.spice.ai/features/text-to-sql">the Nsql
     * docs</a> for how to configure one.
     *
     * @param request the natural-language query
     * @return the generated SQL and the rows it produced
     * @throws ExecutionException if there is an error generating or running the query
     */
    public NsqlResponse nsql(NsqlRequest request) throws ExecutionException {
        byte[] body = doNsqlRequest(request, NSQL_JSON_MEDIA_TYPE);
        NsqlResponse response;
        try {
            response = GSON.fromJson(new String(body, StandardCharsets.UTF_8), NsqlResponse.class);
        } catch (JsonSyntaxException err) {
            throw new ExecutionException("The runtime returned a malformed nsql response", err);
        }
        // An empty body or the JSON literal "null" is valid JSON but not the
        // documented response shape; Gson returns null rather than throwing for
        // either, so check explicitly instead of letting callers hit an
        // unrelated NPE.
        if (response == null) {
            throw new ExecutionException("The runtime returned a malformed nsql response", null);
        }
        return response;
    }

    /**
     * Translates {@code request}'s query into SQL without running it.
     *
     * <p>
     * Use it to inspect or edit the query before running it, or to run it
     * through {@link #sql(String)} or {@link #sqlWithParams(String, Object...)}
     * so the results arrive as Arrow rather than decoded JSON.
     *
     * @param request the natural-language query
     * @return the generated SQL
     * @throws ExecutionException if there is an error generating the query
     */
    public String nsqlGenerateSql(NsqlRequest request) throws ExecutionException {
        byte[] body = doNsqlRequest(request, NSQL_SQL_MEDIA_TYPE);
        return new String(body, StandardCharsets.UTF_8).trim();
    }

    /**
     * Posts {@code request} to {@code /v1/nsql} asking for {@code accept},
     * and returns the response body when the runtime answered 200.
     */
    private byte[] doNsqlRequest(NsqlRequest request, String accept) throws ExecutionException {
        if (request == null) {
            throw new IllegalArgumentException("No NsqlRequest provided");
        }
        if (Strings.isNullOrEmpty(request.getQuery())) {
            throw new IllegalArgumentException(
                    "NsqlRequest.query is required and must be a non-empty natural language query");
        }

        logger.debug("Executing nsql request: {}", request.getQuery());
        try {
            HttpRequest.Builder builder = HttpRequest.newBuilder()
                    .uri(endpoint(this.httpAddress, "/v1/nsql"))
                    .timeout(HTTP_REQUEST_TIMEOUT)
                    .header("Content-Type", "application/json")
                    .header("Accept", accept)
                    .header("User-Agent", userAgentString())
                    .header("X-Spice-User-Agent", Config.getUserAgent())
                    .POST(HttpRequest.BodyPublishers.ofString(GSON.toJson(request)));
            if (!Strings.isNullOrEmpty(this.apiKey)) {
                builder = builder.header("X-API-Key", this.apiKey);
            }

            HttpResponse<byte[]> response = httpClient().send(builder.build(), HttpResponse.BodyHandlers.ofByteArray());

            if (response.statusCode() != 200) {
                String responseBody = new String(response.body(), StandardCharsets.UTF_8).trim();
                logger.error("Nsql request failed - statusCode={}, response={}", response.statusCode(), responseBody);
                throw new ExecutionException(
                        String.format("Failed to execute nsql request. Status Code: %d, Response: %s",
                                response.statusCode(), responseBody),
                        null);
            }
            logger.debug("Nsql request executed successfully");
            return response.body();
        } catch (ExecutionException e) {
            // no need to wrap ExecutionException
            throw e;
        } catch (ConnectException err) {
            logger.error("Cannot connect to Spice runtime at {}: {}", this.httpAddress, err.getMessage());
            throw new ExecutionException(
                    String.format("The Spice runtime is unavailable at %s. Is it running?", this.httpAddress), err);
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new ExecutionException("Interrupted while executing nsql request", err);
        } catch (Exception err) {
            logger.error("Nsql request failed: {}", err.getMessage());
            throw new ExecutionException("Failed to execute nsql request due to error: " + err.toString(), err);
        }
    }

    private FlightStream queryInternal(String sql) {
        FlightChannel[] snapshot = currentChannels();
        FlightChannel channel = selectChannel(snapshot);
        try {
            FlightInfo flightInfo = channel.client.execute(sql, channel.callOptions);
            List<FlightEndpoint> endpoints = flightInfo.getEndpoints();
            if (endpoints.isEmpty()) {
                throw CallStatus.INTERNAL
                        .withDescription("Server returned a FlightInfo with no endpoints for the query")
                        .toRuntimeException();
            }
            if (endpoints.size() > 1) {
                logger.warn("Server returned {} endpoints; sql() consumes only the first. "
                        + "Use sqlWithParams() (ArrowReader) to consume all endpoints.", endpoints.size());
            }
            Ticket ticket = endpoints.get(0).getTicket();
            FlightStream stream = channel.client.getStream(ticket, channel.streamOptions);
            // getStream() reports a failed DoGet (e.g. a channel retired by a
            // concurrent reset()) only on the stream's first next(), outside the
            // retryer. Wait for the schema so it surfaces here and is retried,
            // as FlightInfoReader does for sqlWithParams().
            FlightInfoReader.awaitSchemaOrClose(stream);
            return stream;
        } catch (FlightRuntimeException e) {
            maybeRebuildOnAuthError(e, snapshot);
            throw e;
        }
    }

    private FlightStream queryInternalWithRetry(String sql) throws ExecutionException, RetryException {
        return flightRetryer.call(() -> this.queryInternal(sql));
    }

    private boolean shouldRetry(CallStatus status) {
        switch (status.code()) {
            case UNAVAILABLE:
            case UNKNOWN:
            case TIMED_OUT:
            case INTERNAL:
                return true;
            case UNAUTHENTICATED:
                // Retried after maybeRebuildOnAuthError() re-handshakes; only
                // meaningful for clients that authenticate with a handshake. A
                // rejected Bearer API key is final.
                return usesHandshakeAuth();
            default:
                return false;
        }
    }

    @Override
    public synchronized void close() throws Exception {
        if (closed) {
            return;
        }
        closed = true;
        logger.debug("Closing SpiceClient");
        List<Exception> exceptions = new ArrayList<>();

        // Close cached prepared statements first (best-effort RPCs that need the
        // channels to still be open).
        try {
            closeStatementsQuietly(statementCache.swapGeneration(null));
        } catch (Exception e) {
            logger.warn("Error during prepared statement cleanup: {}", e.getMessage());
            exceptions.add(e);
        }

        // Close Flight channels: current ones and any retired channels whose
        // in-flight work never finished.
        FlightChannel[] snapshot = this.channels;
        this.channels = null;
        List<FlightChannel> toClose = new ArrayList<>(retiredChannels);
        retiredChannels.clear();
        if (snapshot != null) {
            toClose.addAll(java.util.Arrays.asList(snapshot));
        }
        for (FlightChannel channel : toClose) {
            try {
                channel.client.close();
            } catch (Exception e) {
                logger.warn("Error closing Flight channel: {}", e.getMessage());
                exceptions.add(e);
            }
        }
        logger.debug("Flight channels closed");

        // Close allocator
        try {
            if (this.allocator != null) {
                this.allocator.close();
                logger.debug("Arrow allocator closed");
            }
        } catch (Exception e) {
            logger.warn("Error closing Arrow allocator: {}", e.getMessage());
            exceptions.add(e);
        }

        if (!exceptions.isEmpty()) {
            Exception first = exceptions.get(0);
            for (int i = 1; i < exceptions.size(); i++) {
                first.addSuppressed(exceptions.get(i));
            }
            logger.error("SpiceClient closed with {} error(s)", exceptions.size());
            throw first;
        }

        logger.debug("SpiceClient closed successfully");
    }
}
