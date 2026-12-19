# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WK75OMEY%2F20261219%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261219T164730Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECEaCXVzLXdlc3QtMiJHMEUCIBROyvS2IYqj3A6Z6uvT0vMumWTrvMotcoxgDVm9kLYWAiEAlNJa7KBtWsmMDgP0f%2BNTshD5jWQO3MYZnGz%2F63bG8i8qlwQI6f%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDI1qGhl845nhqKNpvCrrA71%2FOt2WdQFPsslNvxwkZGAwjzMMFB%2FdpPkK0Nr7CZlSxvQbyMMVPryBxFJzp5ZDKCsU%2BK3KQ6HNoNTw2Czukk7P9Pw6BQvS%2BBsV97VY36%2BGZBkoGXRnEAsDupOhyifoxIq5x8m8MMnPue4G%2Bcn3BXOG0G3HbUhMg00vdI3Rx32xDai8gIthA4Yuo%2BVkCj0TbNNWS3QawoBVnyYc2KeNY7aHhiMM8TUADFXPpf%2BAYdUoMYvTtnMNiUXPp1eovXNbCpKvB5gxJCY1pftQO5QWs%2F%2ByEnu9N%2F8rNzXNVlkaCEgfVT5Tr3bY9fBy5zfrFjUqKuLnnSOqLAQkDuEbiHdjQhlaBp%2BhG%2BnjLifpaWNQ2FSbmltBFduepts7u%2FfbTvfU8bwkud4QD99HY%2FxyhHU6ONMTp6xjlA2%2B2uVftOT663e%2BptaHnrR5ujqEJeOpPsk0x9wO2G%2Fvfr75L4R6NiMACga57mxZ9uJJJVtLmqyyz6bhlWZrtOh1ATXGGLNfix%2BnFOOTB5SD6JOGDnn%2BLtArjg32fPhyThW6O8sPKmDceJ0gNi5H6coG%2FXFk0zm%2BGXFYqH7q0GiOKjfmbj78psADpQfl5Jdg5GRhJ0cEytcn0EKHmOjXFSYnftDHl%2BFBxm3oDU9oqoqB%2BT9dQai1MLbkmtkGOpYBHrwLXcizIgVklzm%2BacYiavUm1o9IP1CQ6%2ByhEuETq4QLJQeyLNv5X6RHawY84Lr8RW5pphowTRMS%2FiiMmbj8cVJtLe2uP5eT%2BUSxMEmK8SeFM%2Fi1O6afKX4HN31aAngFzxRSkAyENJjlyhRkHEw66GMASfPW4tZZE%2BEgWYQz%2Fj3g3elqJbaKA2pp4OuchCg35uaaz8TX&X-Amz-Signature=f92d6c4fec40d81bad63d3f6efd75dadf065f49a48d5826acf6a05abc1fa18b3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=dd134de88e66de3b&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WK75OMEY%2F20261219%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261219T164730Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECEaCXVzLXdlc3QtMiJHMEUCIBROyvS2IYqj3A6Z6uvT0vMumWTrvMotcoxgDVm9kLYWAiEAlNJa7KBtWsmMDgP0f%2BNTshD5jWQO3MYZnGz%2F63bG8i8qlwQI6f%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDI1qGhl845nhqKNpvCrrA71%2FOt2WdQFPsslNvxwkZGAwjzMMFB%2FdpPkK0Nr7CZlSxvQbyMMVPryBxFJzp5ZDKCsU%2BK3KQ6HNoNTw2Czukk7P9Pw6BQvS%2BBsV97VY36%2BGZBkoGXRnEAsDupOhyifoxIq5x8m8MMnPue4G%2Bcn3BXOG0G3HbUhMg00vdI3Rx32xDai8gIthA4Yuo%2BVkCj0TbNNWS3QawoBVnyYc2KeNY7aHhiMM8TUADFXPpf%2BAYdUoMYvTtnMNiUXPp1eovXNbCpKvB5gxJCY1pftQO5QWs%2F%2ByEnu9N%2F8rNzXNVlkaCEgfVT5Tr3bY9fBy5zfrFjUqKuLnnSOqLAQkDuEbiHdjQhlaBp%2BhG%2BnjLifpaWNQ2FSbmltBFduepts7u%2FfbTvfU8bwkud4QD99HY%2FxyhHU6ONMTp6xjlA2%2B2uVftOT663e%2BptaHnrR5ujqEJeOpPsk0x9wO2G%2Fvfr75L4R6NiMACga57mxZ9uJJJVtLmqyyz6bhlWZrtOh1ATXGGLNfix%2BnFOOTB5SD6JOGDnn%2BLtArjg32fPhyThW6O8sPKmDceJ0gNi5H6coG%2FXFk0zm%2BGXFYqH7q0GiOKjfmbj78psADpQfl5Jdg5GRhJ0cEytcn0EKHmOjXFSYnftDHl%2BFBxm3oDU9oqoqB%2BT9dQai1MLbkmtkGOpYBHrwLXcizIgVklzm%2BacYiavUm1o9IP1CQ6%2ByhEuETq4QLJQeyLNv5X6RHawY84Lr8RW5pphowTRMS%2FiiMmbj8cVJtLe2uP5eT%2BUSxMEmK8SeFM%2Fi1O6afKX4HN31aAngFzxRSkAyENJjlyhRkHEw66GMASfPW4tZZE%2BEgWYQz%2Fj3g3elqJbaKA2pp4OuchCg35uaaz8TX&X-Amz-Signature=f2e8900ad44f4104cd3a459bc0929eac827e9336b3f02adfe4a65a8b804cdc37&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=30523c936e09fd99&x-notion-source=api)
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

