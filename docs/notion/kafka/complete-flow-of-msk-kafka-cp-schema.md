# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YUPBHKNH%2F20261221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261221T045119Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEQaCXVzLXdlc3QtMiJGMEQCIAZuhU7WeWNLAHlCPBwK92CqDqcVfZ5u7qOojH%2FuFvQ0AiB0V1u3jTHhnRoSgEqXu0TrHRaC9y6FlsJVrYtfC224giqOBAgNEAAaDDYzNzQyMzE4MzgwNSIMOyRrlEz7RiW6AFDEKusD9UN%2BiMOwhMBHvtWjbnQbLHpGu45a8kU7OtzA9UMmmO27MpVJvQryaCPpsRnktZB6H9ZUy1BwyWPojQTPaFq%2BdwHkmJuKP%2FVF1bUekDXs8dyM2eWUgUefdGgTvZcg%2FbUlBO6qnYDYPYNwci3PGic1qlr9grinLq%2BzCy9%2FX0EXQvQg%2BJtD7YfpnpqUc8WNkiWxEq2ipqFx5miCADzkPw6P7b8G3q9S6ngSmV9yEIKsyProkjWK%2BLVRsZmyHL3jroV5i2eR4gm3jpMxqO2xc1uU9f7FksashMfwVvrNrOuDeK3Tsy98idCCV2PtZ%2BVUWu82%2FwmrpafUAjEiL7ZKwdXCTueTTXmX%2BCWiYME6Ww71z%2FMDfbisGvAfGdfrLBD9A%2FNCxkWTZrTmBvsvY9EtXHw2ipQM189e7HTNnERdayCnqfnDUwI5QoEoBG3euFuiYR%2Bcq5aTs2j3xHkXRpYhu25gKxtrySQCeY9jDGKawVx83KYXKoQF7xz05EI%2FXwOq21TfTsm%2F7Kv4Cwqiw38KzYzzbUsdKpEdTy1W4HixlMgzr1yjrRQ7XEMZTiLTdnyrG6LaxZ6wVQlkK8gFFd7Ltdr4HqcZ3QFcqVEZLvt4526DFYmqTapb%2FciTumAA02eC7AQ6t3Ib4%2FDQJIYlXJww1cai2QY6lwHthvksl2ZC6T8mTriZOG59cokpOWNV2wHxjgpRiRYa8NXkyxQDIVJ0HedihRhJ8o55gKZanMopy5G%2FJSE8qEXf9oIBbd%2BvVW0AXk91aAtnjD4sd9mRCBqVVGluH6v%2BG7mV%2BOHcOXlEhEK%2FkfmLLWbeTSXXm7AmPv4A6e%2FAiG7lFGGS18NRE0%2BlkyQ8Pg4nlwJaNtE7Gr97&X-Amz-Signature=164ce5b96145a6fd328296cb3c13b1c13fc6872e11f0e1197b32c2ffdfa61eb9&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=015bd7bd5e494677&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YUPBHKNH%2F20261221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261221T045119Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEQaCXVzLXdlc3QtMiJGMEQCIAZuhU7WeWNLAHlCPBwK92CqDqcVfZ5u7qOojH%2FuFvQ0AiB0V1u3jTHhnRoSgEqXu0TrHRaC9y6FlsJVrYtfC224giqOBAgNEAAaDDYzNzQyMzE4MzgwNSIMOyRrlEz7RiW6AFDEKusD9UN%2BiMOwhMBHvtWjbnQbLHpGu45a8kU7OtzA9UMmmO27MpVJvQryaCPpsRnktZB6H9ZUy1BwyWPojQTPaFq%2BdwHkmJuKP%2FVF1bUekDXs8dyM2eWUgUefdGgTvZcg%2FbUlBO6qnYDYPYNwci3PGic1qlr9grinLq%2BzCy9%2FX0EXQvQg%2BJtD7YfpnpqUc8WNkiWxEq2ipqFx5miCADzkPw6P7b8G3q9S6ngSmV9yEIKsyProkjWK%2BLVRsZmyHL3jroV5i2eR4gm3jpMxqO2xc1uU9f7FksashMfwVvrNrOuDeK3Tsy98idCCV2PtZ%2BVUWu82%2FwmrpafUAjEiL7ZKwdXCTueTTXmX%2BCWiYME6Ww71z%2FMDfbisGvAfGdfrLBD9A%2FNCxkWTZrTmBvsvY9EtXHw2ipQM189e7HTNnERdayCnqfnDUwI5QoEoBG3euFuiYR%2Bcq5aTs2j3xHkXRpYhu25gKxtrySQCeY9jDGKawVx83KYXKoQF7xz05EI%2FXwOq21TfTsm%2F7Kv4Cwqiw38KzYzzbUsdKpEdTy1W4HixlMgzr1yjrRQ7XEMZTiLTdnyrG6LaxZ6wVQlkK8gFFd7Ltdr4HqcZ3QFcqVEZLvt4526DFYmqTapb%2FciTumAA02eC7AQ6t3Ib4%2FDQJIYlXJww1cai2QY6lwHthvksl2ZC6T8mTriZOG59cokpOWNV2wHxjgpRiRYa8NXkyxQDIVJ0HedihRhJ8o55gKZanMopy5G%2FJSE8qEXf9oIBbd%2BvVW0AXk91aAtnjD4sd9mRCBqVVGluH6v%2BG7mV%2BOHcOXlEhEK%2FkfmLLWbeTSXXm7AmPv4A6e%2FAiG7lFGGS18NRE0%2BlkyQ8Pg4nlwJaNtE7Gr97&X-Amz-Signature=61d61be7e2137ac76a93fdf99482363c206476b014e73c090a89fa7a3c52cb6d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=35a30633acd64052&x-notion-source=api)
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

