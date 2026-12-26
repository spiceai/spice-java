.PHONY: all
all: build

.PHONY: build
build:
	./mvnw clean compile

.PHONY: test
test:
	_JAVA_OPTIONS="--add-opens=java.base/java.nio=ALL-UNNAMED" ./mvnw test

.PHONY: install
install:
	./mvnw clean install -DskipTests=true -Dgpg.skip

.PHONY: publish
publish:
	./mvnw --settings settings.xml -Dmaven.test.skip=true deploy
