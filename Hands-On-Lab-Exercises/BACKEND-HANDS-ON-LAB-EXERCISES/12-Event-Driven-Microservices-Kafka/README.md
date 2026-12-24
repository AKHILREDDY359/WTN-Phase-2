# 12 - Event-Driven Microservices using Apache Kafka

Demonstrates asynchronous event-driven communication between `student-service` (Producer) and `marks-service` (Consumer) using Apache Kafka and the `student-events` topic.

## Workflow

```text
POST /students (Student Service :8088)
   → StudentEventProducer
   → Kafka topic: student-events (:9092)
   → StudentEventConsumer
   → Marks Service (:8089) → GET /marks/events
```

## Services

| Service | Folder | Port | Role |
| --- | --- | --- | --- |
| Student Service | [student-service](./student-service/) | `8088` | Kafka Producer + creates `student-events` topic |
| Marks Service | [marks-service](./marks-service/) | `8089` | Kafka Consumer (`marks-group`) |

## Exercise 1 — Start Kafka Broker

Using Homebrew (macOS):
```bash
brew install kafka
brew services start kafka
```

Or using Docker:
```bash
docker compose up -d
```

## Exercise 2 — Create `student-events` Topic

The `student-service` automatically creates the topic using a `NewTopic` bean. You can also create/verify it manually:

```bash
kafka-topics --create --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
kafka-topics --list --bootstrap-server localhost:9092
```

## Run Both Services (Exercises 3–7)

```bash
# Terminal 1 (Producer)
cd student-service && mvn spring-boot:run

# Terminal 2 (Consumer)
cd marks-service && mvn spring-boot:run
```

## Test Flow

1. Register a student (triggers Kafka Producer):
   ```bash
   curl -X POST http://localhost:8088/students \
     -H "Content-Type: application/json" \
     -d '{"studentId":101,"studentName":"Ananya Rao","department":"CSE"}'
   ```
2. Check Marks Service console — displays:
   `Marks Service received event: StudentRegistered{id=101, name=Ananya Rao, department=CSE}`
3. View received events via REST:
   ```bash
   curl http://localhost:8089/marks/events
   ```
