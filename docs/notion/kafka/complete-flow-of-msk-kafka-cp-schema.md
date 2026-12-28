# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4662PRJR76A%2F20261228%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261228T221107Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIDqwALFpgDxFZMvo878gfWGuQ3lRuxWADP1gZSfrdcz7AiBau%2FHgy9JIgMM226IMrMzfJbbO0xdSdMdkqQ%2BNOjo11SqXBAjE%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIM97LAf%2FV2L84W6MS8KusD%2FHfIYQu6JYHFrWSXgWgdOJe0%2Bcpwhl2lUviTZ2TXBDy%2BE1I1EuTRB8%2BFQ5BOGu2h3RwgEuyE2CtUHZVDl%2FHvPnY1DiYoV7RTp59bk8ucphhS1OXVQvb%2FIeCjea54iLrHLWPEeRqB9IrtgklKOA5XzKutO%2BnyLf0zMNB31SC9tkBF%2BSW7JqWUp3wGhxiHBfu1wA7mFiE1lFUUGA8UhjbxRipFle0KWu4BmArov3rz6kcESTBnMEv94aUAmrX47q21HMEy5jygw%2FjaCApnfUaKPP3WVJyXxzE1ujlZ23cALEnN0jqDskDY7NXzlxuMo8MrB3%2F7wGeMykcVQerj41lVAAZkJM4gIz9479rjzajO7Mn08XGCqbWoA2HFh%2Fd%2BiSq8SiOaGPxd6YcfYu5Fqb%2Bd9RXnyZFuloGJ16zOHil%2Fj53Po%2BV%2BOYs5OsKLq0HBdpTZWl0dIQRmqC%2FEmzHWGl2XJajnFjzUqi6GXZjKqy%2FSkLwF5Ww46qHrOscFv%2FPkenRJTZ%2BVPVpxXdrB%2Boz1i8qH4m0EDJEyWHFhyhk2Gf%2BLYP6AYuoW1gx2y%2FhHBUKyL0RnhBxGwh9n6OqN48T1A86NNlPubCARwpA%2BfFWmKLcoHhsLjiynuI%2BUwrhknAwd4%2B0x5FlBSl7atmwpVBMwqefK2QY6lwG5HSMVKIOxkOiUzt5YQ2EXhohszJDgZR77I9nIaqSyxLMO4%2Fi69xL9xLD3f%2FYmZxqg2znm%2FdraAJlMySpcLk%2FZ81BzTQKd31ZU2p8cmDFGaEFOVpk9653Z8OXlr5P9sBu6eG5OGRYzagyUnNtBgCOaxzK47RBR6DuCG0g%2Fefd9GS3qJt89oAj3rp6hddhdHC5L8C%2FIY8Uq&X-Amz-Signature=48b0be63b4e7ff7afe2e54140123fbf630d0e0166b50c3aa74948ec113d7ce98&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=b5d1ede8927acc58&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4662PRJR76A%2F20261228%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261228T221107Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIDqwALFpgDxFZMvo878gfWGuQ3lRuxWADP1gZSfrdcz7AiBau%2FHgy9JIgMM226IMrMzfJbbO0xdSdMdkqQ%2BNOjo11SqXBAjE%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIM97LAf%2FV2L84W6MS8KusD%2FHfIYQu6JYHFrWSXgWgdOJe0%2Bcpwhl2lUviTZ2TXBDy%2BE1I1EuTRB8%2BFQ5BOGu2h3RwgEuyE2CtUHZVDl%2FHvPnY1DiYoV7RTp59bk8ucphhS1OXVQvb%2FIeCjea54iLrHLWPEeRqB9IrtgklKOA5XzKutO%2BnyLf0zMNB31SC9tkBF%2BSW7JqWUp3wGhxiHBfu1wA7mFiE1lFUUGA8UhjbxRipFle0KWu4BmArov3rz6kcESTBnMEv94aUAmrX47q21HMEy5jygw%2FjaCApnfUaKPP3WVJyXxzE1ujlZ23cALEnN0jqDskDY7NXzlxuMo8MrB3%2F7wGeMykcVQerj41lVAAZkJM4gIz9479rjzajO7Mn08XGCqbWoA2HFh%2Fd%2BiSq8SiOaGPxd6YcfYu5Fqb%2Bd9RXnyZFuloGJ16zOHil%2Fj53Po%2BV%2BOYs5OsKLq0HBdpTZWl0dIQRmqC%2FEmzHWGl2XJajnFjzUqi6GXZjKqy%2FSkLwF5Ww46qHrOscFv%2FPkenRJTZ%2BVPVpxXdrB%2Boz1i8qH4m0EDJEyWHFhyhk2Gf%2BLYP6AYuoW1gx2y%2FhHBUKyL0RnhBxGwh9n6OqN48T1A86NNlPubCARwpA%2BfFWmKLcoHhsLjiynuI%2BUwrhknAwd4%2B0x5FlBSl7atmwpVBMwqefK2QY6lwG5HSMVKIOxkOiUzt5YQ2EXhohszJDgZR77I9nIaqSyxLMO4%2Fi69xL9xLD3f%2FYmZxqg2znm%2FdraAJlMySpcLk%2FZ81BzTQKd31ZU2p8cmDFGaEFOVpk9653Z8OXlr5P9sBu6eG5OGRYzagyUnNtBgCOaxzK47RBR6DuCG0g%2Fefd9GS3qJt89oAj3rp6hddhdHC5L8C%2FIY8Uq&X-Amz-Signature=dff8a4dbcbba8dd87c62b912e1eae8d4894b903595fcaa50711c02a4b6c2b482&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9d4ba0eb58695293&x-notion-source=api)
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

