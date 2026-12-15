# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TMZDRQIR%2F20261215%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261215T115421Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELr%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQDXLbTND0AY2HBRaHepN%2BtX6R9ynfPrYYvGciyfiqPrYwIhALwkQctZVomNVcz5mnX%2Fh8IUNNU2znobBX%2Fc7ITjiwacKogECIL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgwNaNMiGYzg6bzdKs8q3APidDKMKWRQha65TfcZur7BcRxswXsJpu0uAguGGw1ezRqpaEHBJOMAW1JAA30M2qBQs%2BSVq3uT6PBgOEGklhFF2c%2BpeLmOomIYEBMyYQgBKPDHxQJVGqMN1lACEukAgZHzwQAC0%2BLL6DyuZyOv9zwqd7bMNr1vvaGtzcnGZcDdZZCGr9LRvnh3l4dBSjy7nPjdWB5FtejkMRk%2BnKjaePuV0dCNn25vHiuxDmmRQYP3b1mgLETYIJqtGzCd%2BL00a1H7Xww%2FRIR1Yx2y0LoJdOfgsw9pt6Mf%2B%2BrHAWAqSVqcL0H8Wo7P%2BfEc3Z9piRuPolmH9D4GNsMG3LGfNxgnzfWqfjZ1rap5THY45xau3NqOPm30ARx6HzSx7ZZEuAAsIP4irsGj6YkMTkCMzUHFmQT6aA%2FlbH%2FFxOqPI%2BBJ3t0eBVh98Q8N74XBAr7w%2FQp1o59bl273nqdadkbw%2BTb6XHpA8wBen1vCS38UNCxhtFfJ5cdoyO7kdrsU2DZZkNBJaIAEQ7kY0AjR9vw7vEEf7nGO5ZNeI302fVh2oAKi4GbMseKa4MWB7SUs%2BWHwcYNAZzVsQBWuUcbYEM1E%2B6BTryz82Az7NWQgavQC8rcmZHt5fzi4M9hG%2FhfbfSF3nzDyooTZBjqkARsJy%2B0Zkrp3yU4PIGVHbeax2is0BRYcl9VywGzOgKPis7T1yI4j7Hid3NUXg6ns2y%2FU7hXViM33WnylUf5M0AiAUNa7Flk19BbihsC3k2Tgj9Kbjv5UNxxiezL9E%2BEG9Pjf06VIcFIJoIFOGx76iPsQhcrRqgkxgxHdU6j23zs0nhjnp%2B7%2FQblTNJhwHYZnjdKvHu7cqZQ36ITEVumJ15Ok%2FFsW&X-Amz-Signature=8396255cd6360c6faaa5b56b284a4c537f4d5ddb5eb47cc3e29d44f7f8cd69fa&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=98248a77a261f553&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TMZDRQIR%2F20261215%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261215T115421Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELr%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQDXLbTND0AY2HBRaHepN%2BtX6R9ynfPrYYvGciyfiqPrYwIhALwkQctZVomNVcz5mnX%2Fh8IUNNU2znobBX%2Fc7ITjiwacKogECIL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgwNaNMiGYzg6bzdKs8q3APidDKMKWRQha65TfcZur7BcRxswXsJpu0uAguGGw1ezRqpaEHBJOMAW1JAA30M2qBQs%2BSVq3uT6PBgOEGklhFF2c%2BpeLmOomIYEBMyYQgBKPDHxQJVGqMN1lACEukAgZHzwQAC0%2BLL6DyuZyOv9zwqd7bMNr1vvaGtzcnGZcDdZZCGr9LRvnh3l4dBSjy7nPjdWB5FtejkMRk%2BnKjaePuV0dCNn25vHiuxDmmRQYP3b1mgLETYIJqtGzCd%2BL00a1H7Xww%2FRIR1Yx2y0LoJdOfgsw9pt6Mf%2B%2BrHAWAqSVqcL0H8Wo7P%2BfEc3Z9piRuPolmH9D4GNsMG3LGfNxgnzfWqfjZ1rap5THY45xau3NqOPm30ARx6HzSx7ZZEuAAsIP4irsGj6YkMTkCMzUHFmQT6aA%2FlbH%2FFxOqPI%2BBJ3t0eBVh98Q8N74XBAr7w%2FQp1o59bl273nqdadkbw%2BTb6XHpA8wBen1vCS38UNCxhtFfJ5cdoyO7kdrsU2DZZkNBJaIAEQ7kY0AjR9vw7vEEf7nGO5ZNeI302fVh2oAKi4GbMseKa4MWB7SUs%2BWHwcYNAZzVsQBWuUcbYEM1E%2B6BTryz82Az7NWQgavQC8rcmZHt5fzi4M9hG%2FhfbfSF3nzDyooTZBjqkARsJy%2B0Zkrp3yU4PIGVHbeax2is0BRYcl9VywGzOgKPis7T1yI4j7Hid3NUXg6ns2y%2FU7hXViM33WnylUf5M0AiAUNa7Flk19BbihsC3k2Tgj9Kbjv5UNxxiezL9E%2BEG9Pjf06VIcFIJoIFOGx76iPsQhcrRqgkxgxHdU6j23zs0nhjnp%2B7%2FQblTNJhwHYZnjdKvHu7cqZQ36ITEVumJ15Ok%2FFsW&X-Amz-Signature=dbf4f3bff69abd252e65ddffb2e5ac5898ac5635d07e55b5c1a3ddcd417878ed&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=13f5fa8a30a4d64c&x-notion-source=api)
For example:
1. User places an order.
1. Order Service publishes **`OrderCreated`** to Kafka.
1. Payment Service consumes that event.
1. Inventory Service consumes that event.
1. Notification Service consumes that event.
Now:
- Order Service doesn't need to know all the consumers.
- Services can process events independently.
- A new service can subscribe to the same event without changing the order service.
- If a consumer is temporarily down, Kafka can retain the event for later processing (subject to retention and consumer configuration).


## **Direct communication vs Kafka communication**
| **Direct communication** | **Kafka communication** |
| --- | --- |
| Service A calls Service B | Service A publishes an event |
| Service A knows the destination | Service A knows the Kafka topic |
| Often synchronous | Commonly asynchronous |
| Receiver must be available for an immediate response | Consumer can process the event later |
| More direct dependencies | Looser coupling |


## **5. How to explain Kafka in simple terms (interview answer)**
You can use this definition:
"Apache Kafka is a distributed event-streaming platform that allows multiple applications or microservices to communicate through events without directly depending on each other. Instead of one service calling another service directly, it publishes an event to Kafka, and other interested services consume that event independently."
**Remember this important difference:**
- REST API: I want to talk directly to a particular service.
- Kafka: I want to publish an event, and whoever is interested can consume it.
That's the main problem Kafka helps solve: **tight coupling and direct dependencies between services.**

