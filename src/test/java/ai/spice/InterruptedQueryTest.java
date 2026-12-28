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

import java.net.URI;
import java.util.Collections;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

import org.apache.arrow.flight.FlightDescriptor;
import org.apache.arrow.flight.FlightEndpoint;
import org.apache.arrow.flight.FlightInfo;
import org.apache.arrow.flight.FlightProducer.CallContext;
import org.apache.arrow.flight.FlightProducer.ServerStreamListener;
import org.apache.arrow.flight.FlightProducer.StreamListener;
import org.apache.arrow.flight.FlightServer;
import org.apache.arrow.flight.Location;
import org.apache.arrow.flight.Result;
import org.apache.arrow.flight.Ticket;
import org.apache.arrow.flight.sql.NoOpFlightSqlProducer;
import org.apache.arrow.flight.sql.impl.FlightSql;
import org.apache.arrow.memory.BufferAllocator;
import org.apache.arrow.memory.RootAllocator;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.pojo.ArrowType;
import org.apache.arrow.vector.types.pojo.Field;
import org.apache.arrow.vector.types.pojo.Schema;

import com.google.protobuf.Any;
import com.google.protobuf.ByteString;

import junit.framework.TestCase;

/**
 * Interrupting a thread that waits for a query's result stream to open must
 * end the call: the query is not run again, and the thread stays interrupted.
 */
public class InterruptedQueryTest extends TestCase {

    private static final Schema SCHEMA = new Schema(
            Collections.singletonList(Field.nullable("id", new ArrowType.Int(64, true))));

    private BufferAllocator allocator;
    private FlightServer server;
    private final AtomicInteger doGetCalls = new AtomicInteger();
    private final CountDownLatch firstDoGetStarted = new CountDownLatch(1);
    private final CountDownLatch releaseDoGet = new CountDownLatch(1);

    @Override
    protected void setUp() throws Exception {
        super.setUp();
        allocator = new RootAllocator(Long.MAX_VALUE);
        server = FlightServer.builder(allocator, Location.forGrpcInsecure("localhost", 0), new Producer()).build();
        server.start();
    }

    @Override
    protected void tearDown() throws Exception {
        releaseDoGet.countDown();
        server.shutdown();
        server.awaitTermination();
        allocator.close();
        super.tearDown();
    }

    public void testInterruptedSqlIsNotRetried() throws Exception {
        assertInterruptEndsCall(client -> {
            client.sql("SELECT 1").close();
            return null;
        });
    }

    public void testInterruptedSqlWithParamsIsNotRetried() throws Exception {
        assertInterruptEndsCall(client -> {
            client.sqlWithParams("SELECT 1").close();
            return null;
        });
    }

    private interface Query {
        Void run(SpiceClient client) throws Exception;
    }

    private void assertInterruptEndsCall(Query query) throws Exception {
        try (SpiceClient client = SpiceClient.builder()
                .withFlightAddress(new URI("grpc://localhost:" + server.getPort()))
                .build()) {
            AtomicReference<Throwable> thrown = new AtomicReference<>();
            AtomicBoolean stillInterrupted = new AtomicBoolean();
            Callable<Void> call = () -> query.run(client);
            Thread caller = new Thread(() -> {
                try {
                    call.call();
                } catch (Throwable t) {
                    thrown.set(t);
                }
                stillInterrupted.set(Thread.currentThread().isInterrupted());
            }, "interrupted-query");
            caller.setDaemon(true);
            caller.start();

            assertTrue("the server should receive the query", firstDoGetStarted.await(10, TimeUnit.SECONDS));
            caller.interrupt();

            long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(5);
            while (caller.isAlive() && doGetCalls.get() == 1 && System.nanoTime() < deadline) {
                caller.join(20);
            }
            int doGets = doGetCalls.get();
            boolean returned = !caller.isAlive();
            releaseDoGet.countDown();
            caller.join(TimeUnit.SECONDS.toMillis(10));

            assertEquals("an interrupted query must not be run again", 1, doGets);
            assertTrue("the interrupted call should return promptly", returned);
            assertNotNull("the interrupted call should fail", thrown.get());
            assertTrue("the thread should stay interrupted", stillInterrupted.get());
        }
    }

    private final class Producer extends NoOpFlightSqlProducer {

        @Override
        public FlightInfo getFlightInfoStatement(FlightSql.CommandStatementQuery command, CallContext context,
                FlightDescriptor descriptor) {
            return flightInfo(descriptor, FlightSql.TicketStatementQuery.newBuilder()
                    .setStatementHandle(ByteString.copyFromUtf8("q")).build());
        }

        @Override
        public void getStreamStatement(FlightSql.TicketStatementQuery ticket, CallContext context,
                ServerStreamListener listener) {
            serveAfterRelease(listener);
        }

        @Override
        public void createPreparedStatement(FlightSql.ActionCreatePreparedStatementRequest request,
                CallContext context, StreamListener<Result> listener) {
            listener.onNext(new Result(Any.pack(FlightSql.ActionCreatePreparedStatementResult.newBuilder()
                    .setPreparedStatementHandle(ByteString.copyFromUtf8("ps"))
                    .setDatasetSchema(ByteString.copyFrom(SCHEMA.serializeAsMessage()))
                    .build()).toByteArray()));
            listener.onCompleted();
        }

        @Override
        public void closePreparedStatement(FlightSql.ActionClosePreparedStatementRequest request,
                CallContext context, StreamListener<Result> listener) {
            listener.onCompleted();
        }

        @Override
        public FlightInfo getFlightInfoPreparedStatement(FlightSql.CommandPreparedStatementQuery command,
                CallContext context, FlightDescriptor descriptor) {
            return flightInfo(descriptor, command);
        }

        @Override
        public void getStreamPreparedStatement(FlightSql.CommandPreparedStatementQuery command, CallContext context,
                ServerStreamListener listener) {
            serveAfterRelease(listener);
        }

        private FlightInfo flightInfo(FlightDescriptor descriptor, com.google.protobuf.Message ticket) {
            return new FlightInfo(SCHEMA, descriptor,
                    Collections.singletonList(new FlightEndpoint(new Ticket(Any.pack(ticket).toByteArray()))), -1, -1);
        }

        private void serveAfterRelease(ServerStreamListener listener) {
            doGetCalls.incrementAndGet();
            firstDoGetStarted.countDown();
            try {
                releaseDoGet.await(30, TimeUnit.SECONDS);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            try (VectorSchemaRoot root = VectorSchemaRoot.create(SCHEMA, allocator)) {
                listener.start(root);
                listener.completed();
            }
        }
    }
}
