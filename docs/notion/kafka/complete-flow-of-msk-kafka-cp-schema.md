# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663SVCVFUE%2F20261227%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261227T050149Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIHD1YBrOKoFVqBqvlVFDbtwbAzVcdqEdhIYINfUFpxI1AiEA1liI3LYubI7t7XGq7%2BZBrgFj5maxtLY0NHqyOYYbiw0qlwQIm%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDH3j2GtT54upEx0DEirrA%2FmeXj2oBKYn1FiMCanzyQluvmJJj1BlE7pHQ%2BO9LIzMrltwgcQxW8USnQeur9SDwA7gGIvxk2IMUedz3IXIQFteRR4ZPK7GHO2ZvWj%2Be9m4JRFPWWIHMf5ffRdVbcsF4bqQyvAx3QH8Yo1%2B7MT8ElOIVeO%2B68c5euWOOrj36%2Bp29am%2BEASUyprXmgyl6qZkl7n290HtBpZp9dO6PgcvE4sI2fid4vrtcrRFdbjSseumNeWJL%2F%2BH1GlMxtQRdShdi9Z6RW0QFu0iQaGCd6evAXK07JkDvo21E3oN5gtw51Lu%2FNXyWFr9qgqSnoAZQZOO%2FFIeAJFMG9Zemr4zEqD%2BV%2BTC0qE%2BSvUhbwfKtqdd6%2Bzz4Eo5qQ3r3APbjKHjkvA%2FD2AXNhR0pyf3osMN6htPGtVGYm2x8bwU%2F9bgeLIXtxkv1RLRx3hYVcotK2hn9k%2FBUSMw28C3uGZl0%2BuHjHFDYA51H1ML0zcHR4%2F91s0Qzxtf7m3GqIeDAHJYd8P24d44wSbYGR%2FRkZVFxXzNTMU%2BsL9%2BfgIpYIqIuOONGjckxFkzGatDS1V56qHVIWyF%2FrBUNxORUx%2BnRfwcz409eCgwdCf5PGEXQmpleicXdYW4CRUhC6JCREvAO%2FapnSKU3IvwIsRTzqn%2BJEiokBaIMOXkwdkGOpYBmgexD2qvTIrDX8KfsRYWodaVbStI1S8wVxcC6hJkIiiVZr9poresPRWLcoYgDQDXbdYOZLpOZIyz5HqFjcYwlXmZjRX5LCC0cqML%2F6GAtQ9qP3wmIB55DaeVB3P7bBn2G7T0K6rKTAb5Yjixcn7cdvJp8NXLN2pk%2BY7Rr8AQ1iiIIQ5lV%2BAN%2BOvk7eNJdRutWCWAUGfN&X-Amz-Signature=537c1ae7442b37015380003acd9be9400ffcd43730a2f51bfa57d408b7db69a2&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=15cb5877e62b37d5&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663SVCVFUE%2F20261227%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261227T050149Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIHD1YBrOKoFVqBqvlVFDbtwbAzVcdqEdhIYINfUFpxI1AiEA1liI3LYubI7t7XGq7%2BZBrgFj5maxtLY0NHqyOYYbiw0qlwQIm%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDH3j2GtT54upEx0DEirrA%2FmeXj2oBKYn1FiMCanzyQluvmJJj1BlE7pHQ%2BO9LIzMrltwgcQxW8USnQeur9SDwA7gGIvxk2IMUedz3IXIQFteRR4ZPK7GHO2ZvWj%2Be9m4JRFPWWIHMf5ffRdVbcsF4bqQyvAx3QH8Yo1%2B7MT8ElOIVeO%2B68c5euWOOrj36%2Bp29am%2BEASUyprXmgyl6qZkl7n290HtBpZp9dO6PgcvE4sI2fid4vrtcrRFdbjSseumNeWJL%2F%2BH1GlMxtQRdShdi9Z6RW0QFu0iQaGCd6evAXK07JkDvo21E3oN5gtw51Lu%2FNXyWFr9qgqSnoAZQZOO%2FFIeAJFMG9Zemr4zEqD%2BV%2BTC0qE%2BSvUhbwfKtqdd6%2Bzz4Eo5qQ3r3APbjKHjkvA%2FD2AXNhR0pyf3osMN6htPGtVGYm2x8bwU%2F9bgeLIXtxkv1RLRx3hYVcotK2hn9k%2FBUSMw28C3uGZl0%2BuHjHFDYA51H1ML0zcHR4%2F91s0Qzxtf7m3GqIeDAHJYd8P24d44wSbYGR%2FRkZVFxXzNTMU%2BsL9%2BfgIpYIqIuOONGjckxFkzGatDS1V56qHVIWyF%2FrBUNxORUx%2BnRfwcz409eCgwdCf5PGEXQmpleicXdYW4CRUhC6JCREvAO%2FapnSKU3IvwIsRTzqn%2BJEiokBaIMOXkwdkGOpYBmgexD2qvTIrDX8KfsRYWodaVbStI1S8wVxcC6hJkIiiVZr9poresPRWLcoYgDQDXbdYOZLpOZIyz5HqFjcYwlXmZjRX5LCC0cqML%2F6GAtQ9qP3wmIB55DaeVB3P7bBn2G7T0K6rKTAb5Yjixcn7cdvJp8NXLN2pk%2BY7Rr8AQ1iiIIQ5lV%2BAN%2BOvk7eNJdRutWCWAUGfN&X-Amz-Signature=61e15884f48152f86443024586208583753c1950458bf2b99db4b40e66550ba1&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=5fb0a1c083035ff7&x-notion-source=api)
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

