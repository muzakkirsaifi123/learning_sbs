# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TY37SFNG%2F20261203%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261203T171045Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIHDnWn8GfpxfGXP%2B5J9axO6he52WUjfUKzg7k3IdA69MAiAQsoQ1ImlbUlHuGbUbRwLlvWqZTNkOvjiy%2FlAtPPfGMCr%2FAwhpEAAaDDYzNzQyMzE4MzgwNSIMJqLfrTyXrVInxGeCKtwDtoDFrUqp4ziEShwWDXhg%2FfpVT%2B7eejpVOoF3WkyZI9ik0tYzOr7%2F9OJDXJ1QeOOZbd9P0aH67ORkc8C4rMhfW79PgXhgdH4B0dvGF9CYOQQ5vNN5jts0QO4qMrlYEVgx%2BIMS3LsICZPZLoBM%2Fqxr9IQ8lLcMzq0%2Buq1ALwSCU6WlL4ize6L5mUmOm3EdqBYMatnxl4s%2FYbbftLJK%2BwBh5jAYUKRTKXuDjjzgG7GfDb8pXVPMZ3X%2BQfrjJEdaH6c5j79Op0EbAK1t2j9DbNO%2BanB9EcA9g3zu6Bv630n1v101E%2BKOl8l%2FA%2BjPD4jIXs4gZEWSNRvKbN73IIEcFepz0LyVUAhCABRnxajNGiwGJWy8zw3jl28qE4MNl9C7LVDI%2B2dWOqn4ushNoyScQwbwVGFSn%2B4GhMtQFhCZYz9gqZdp%2BPMx%2FSpNpJoUN5aVqd9VhY4AABBIdQx5KXhzL%2Fr%2BMv%2FJtTYz4G3hzg5oLBTIrL5bPMgIPMUTXvHqnNvsHPwZgC1U9kfc4ffCynKK5ajZKyA2KvPaYoIbrNTIHs%2Bu8XZqLta7iMGORAR8luwEjoakXY5wfolzPegfNskKH802nflUlippNUhnw%2BJ%2FzcnboRPMwHnwMIoaQWybxc0whrPG2AY6pgEtaVUIMvBWVNTibMvCCPHCCQB7xJjsTnXQH1hjcRIETRqAKVWVroQ85uW5ltsUZ2bGrkrQ31Dl8DMy%2B2UBOcCqDyqF9rKaR0fh%2Fg0awayT9TwNUD5wSF8vPZG4GwiUKTSSWi8XFOIYUUBWCPrC17j0%2FOW456ecmF6C%2FElOcdUgMX2ZUCWacr6p5ZBvp0I4MZgOl8nwRL9TwroBp9mVTBpg3FI3VW5v&X-Amz-Signature=9dc979ad0da4f95915637331be961eefcd0e03b46ae93e399c38d8f89d6ba2cd&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TY37SFNG%2F20261203%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261203T171045Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIHDnWn8GfpxfGXP%2B5J9axO6he52WUjfUKzg7k3IdA69MAiAQsoQ1ImlbUlHuGbUbRwLlvWqZTNkOvjiy%2FlAtPPfGMCr%2FAwhpEAAaDDYzNzQyMzE4MzgwNSIMJqLfrTyXrVInxGeCKtwDtoDFrUqp4ziEShwWDXhg%2FfpVT%2B7eejpVOoF3WkyZI9ik0tYzOr7%2F9OJDXJ1QeOOZbd9P0aH67ORkc8C4rMhfW79PgXhgdH4B0dvGF9CYOQQ5vNN5jts0QO4qMrlYEVgx%2BIMS3LsICZPZLoBM%2Fqxr9IQ8lLcMzq0%2Buq1ALwSCU6WlL4ize6L5mUmOm3EdqBYMatnxl4s%2FYbbftLJK%2BwBh5jAYUKRTKXuDjjzgG7GfDb8pXVPMZ3X%2BQfrjJEdaH6c5j79Op0EbAK1t2j9DbNO%2BanB9EcA9g3zu6Bv630n1v101E%2BKOl8l%2FA%2BjPD4jIXs4gZEWSNRvKbN73IIEcFepz0LyVUAhCABRnxajNGiwGJWy8zw3jl28qE4MNl9C7LVDI%2B2dWOqn4ushNoyScQwbwVGFSn%2B4GhMtQFhCZYz9gqZdp%2BPMx%2FSpNpJoUN5aVqd9VhY4AABBIdQx5KXhzL%2Fr%2BMv%2FJtTYz4G3hzg5oLBTIrL5bPMgIPMUTXvHqnNvsHPwZgC1U9kfc4ffCynKK5ajZKyA2KvPaYoIbrNTIHs%2Bu8XZqLta7iMGORAR8luwEjoakXY5wfolzPegfNskKH802nflUlippNUhnw%2BJ%2FzcnboRPMwHnwMIoaQWybxc0whrPG2AY6pgEtaVUIMvBWVNTibMvCCPHCCQB7xJjsTnXQH1hjcRIETRqAKVWVroQ85uW5ltsUZ2bGrkrQ31Dl8DMy%2B2UBOcCqDyqF9rKaR0fh%2Fg0awayT9TwNUD5wSF8vPZG4GwiUKTSSWi8XFOIYUUBWCPrC17j0%2FOW456ecmF6C%2FElOcdUgMX2ZUCWacr6p5ZBvp0I4MZgOl8nwRL9TwroBp9mVTBpg3FI3VW5v&X-Amz-Signature=e32946fe074a37977425eb1e30560f0f6989ee74ec0da2f776952981bc0f3c20&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

