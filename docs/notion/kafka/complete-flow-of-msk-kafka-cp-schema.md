# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663NHIS2MY%2F20261128%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261128T232914Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECsaCXVzLXdlc3QtMiJIMEYCIQCll7GdFm5X9hdgen7PvZD8u3X2AW215g7cwwNjEBrs4gIhAJonD15KthVyTtY4X9qijZxsAJ5AETHkeub7%2BWuTBJdZKogECPT%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgxJA%2F4sWhBTRSWO%2B%2Foq3AMng0b4lvzEtdW3Hk%2Fk%2FAvgvI9o1%2FzRnCw%2Fu%2FBdS51n5gnDkHARIx3EU%2FvM2XlQm%2Bjcs5zk4i1Zwfx8co7YQDofteVZS%2Fgl7uUK9rRPyJOzQXckHhHtH1ZYUVd%2BZeaxwEl2aQqpZlAP1e%2BBKDdBFVMMFpgL3vFGEE%2FzgKh5G5p6QwnoB2V9K2y4RqDHUnqsU%2F2cICq3U85RH9VngKHkPko7%2FiqDbfarz%2BysXzoVzCK%2FdEYAOAsvW70L93d7JJeaz5HqfWqoNgtMBttfwVKzk3P7qjqFBnZZoGUVO0gZ3YEMjoka39u4LLOlscX1lUDknG0osvF75jp9Xt2xeHpO4SD1lUOo8Sfejlp91V8rxqH9x05JmK6ihsKrxcsGs6eDLwJ3QPTPIBv98LBKDL16WRfqiCXRqlervJkROfONeKq26HsrRnJyIaOH20JfWeyPTclZmR%2FnVGp1Mq3so6PlOTVWX7BcNMVGfYmHShBZdS2i32td1oKvm1LfDm0QCTaztoNa1ZErgID92Zcp5D1UB6s5mNDgHkqILZZuQYXVZAHakHmTvrCPs5yMwNGRVEZL3BCv0HcS%2Ffxzy%2BD%2BgNWWxnhGH4NOtINKg3x1YC4lp98ZBsZJOAa5KED8XIj3HjDXx6zYBjqkAUcLlM5YWUQmYPGKLA5ADCZWkaecbbYc4ouS9C%2FXrr2jsxMIXcOlySCwMqSB9DsWuUoCpe8FhGRZVJUcuP6x4hCKdRyxw0NTkUHi3Hl%2BG%2B9HDhg%2F%2FM%2F%2BCPDU70W%2BuzIOMiO7RbACJ%2BxAqhJNVXQHYkv7lYRfcMDOBC6Gw5FPkdUkEw2PlYAVeOwhImiv%2FyR3EZaOpcIiMpDDSgVBVz4ZL6umW%2BEO&X-Amz-Signature=c1e9f372bee3742bce400f7d50b1d359f22a2591f6ce22ed512253808b280c29&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663NHIS2MY%2F20261128%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261128T232914Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECsaCXVzLXdlc3QtMiJIMEYCIQCll7GdFm5X9hdgen7PvZD8u3X2AW215g7cwwNjEBrs4gIhAJonD15KthVyTtY4X9qijZxsAJ5AETHkeub7%2BWuTBJdZKogECPT%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgxJA%2F4sWhBTRSWO%2B%2Foq3AMng0b4lvzEtdW3Hk%2Fk%2FAvgvI9o1%2FzRnCw%2Fu%2FBdS51n5gnDkHARIx3EU%2FvM2XlQm%2Bjcs5zk4i1Zwfx8co7YQDofteVZS%2Fgl7uUK9rRPyJOzQXckHhHtH1ZYUVd%2BZeaxwEl2aQqpZlAP1e%2BBKDdBFVMMFpgL3vFGEE%2FzgKh5G5p6QwnoB2V9K2y4RqDHUnqsU%2F2cICq3U85RH9VngKHkPko7%2FiqDbfarz%2BysXzoVzCK%2FdEYAOAsvW70L93d7JJeaz5HqfWqoNgtMBttfwVKzk3P7qjqFBnZZoGUVO0gZ3YEMjoka39u4LLOlscX1lUDknG0osvF75jp9Xt2xeHpO4SD1lUOo8Sfejlp91V8rxqH9x05JmK6ihsKrxcsGs6eDLwJ3QPTPIBv98LBKDL16WRfqiCXRqlervJkROfONeKq26HsrRnJyIaOH20JfWeyPTclZmR%2FnVGp1Mq3so6PlOTVWX7BcNMVGfYmHShBZdS2i32td1oKvm1LfDm0QCTaztoNa1ZErgID92Zcp5D1UB6s5mNDgHkqILZZuQYXVZAHakHmTvrCPs5yMwNGRVEZL3BCv0HcS%2Ffxzy%2BD%2BgNWWxnhGH4NOtINKg3x1YC4lp98ZBsZJOAa5KED8XIj3HjDXx6zYBjqkAUcLlM5YWUQmYPGKLA5ADCZWkaecbbYc4ouS9C%2FXrr2jsxMIXcOlySCwMqSB9DsWuUoCpe8FhGRZVJUcuP6x4hCKdRyxw0NTkUHi3Hl%2BG%2B9HDhg%2F%2FM%2F%2BCPDU70W%2BuzIOMiO7RbACJ%2BxAqhJNVXQHYkv7lYRfcMDOBC6Gw5FPkdUkEw2PlYAVeOwhImiv%2FyR3EZaOpcIiMpDDSgVBVz4ZL6umW%2BEO&X-Amz-Signature=7c9b9d2232484e836687b183ba8cc6662ceb8fb25bf24f2163123eace26ad414&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

