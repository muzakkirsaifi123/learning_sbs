# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466Z4PYDLJS%2F20261204%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261204T203245Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCV%2BxBCBNEusA81%2FmPpwDFezeKEbwwzjY0%2BQuGxL5ttggIgaTtxYf5VbrNqFVyWUDhgNoUmmAtvPVVUNTc7YFyXQAEqiAQIg%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDMRDo6%2Bh3q4%2Bc4bDPircA0wsDCaaz87fonBnKt80hN3Yd7F89xF4sUjEbD1CKbDoASTH%2FRsBvHl0l5oaFdGuemTeKTcQ2WRChVF84ifbIC8S97Hs4B1EquYgU8nC0QPB6j5H6jQQuVwZAvZ12CuogdEnaeHBY6TrxN9fEgF0QGhAvgxN5OkK2McJuu5c8IWWRQ%2FZloiYMXf4ig35cxbv1m2U3a9vAazXn8PlEEZdLOVQPqAH65lOSwq4wjOoqkWgbgQlP0Hr02ElHsZcXaClrQswHoAKdw0tw3eNerd1z%2BCOzg3x0R%2BBeVdEnmylPlxulq1LW7AMG3D7XpocKXwg9BU2lgEJCpUlBcyUS3H1dCb3VFNUkmZyNe8MtYX3rlBgKKfg5uVlYbRMpEwShRnHTshm1YeettiuP11MsT1PYGkxdUipmZXMpTRzGh09Yd0%2BIEI%2FqBR6orwPNY59PqQJ86D90voFfYBPG37W0gNlYvgc68aINkEDgekcZLVcIYmgRvmSKYRRjlG2cDEcBic9z9o0d21V7F0pYrACHXQbGwWXtNZWcmoczmPxPvqHSgN4ATVpOyrxkt9yDcOxJpG5K4HAdwQ1jLou8zUWppwNsGuoFq2JgUFPSrmpU0nFThjPrsvi2BOQNHSP89LDMNaMzNgGOqUBNhCWcpZEmNDIJhfGPyGspZGs7bRbLgNRLHi704WoI1JS9eKsEKkkMDysi2zITHJgxXailQFQMNUjTr%2BgRpy9U65jq0blLyf4vcEMVsn0n289DDnKWQQ1s02fGFqRjEeZQf3ZvHO7hzkYB6vvySn8EkX6eSV%2Fg%2BIfh5HGjgxjpTOKwF%2Frae4ZFpSaeNJ2Dcvm%2BUtD1Lt6XbjPeyCzFShCPESfz5if&X-Amz-Signature=59f8bdf4dd29da380bc0a2840eeb7d9da22360ce600f62101b339191fd468629&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466Z4PYDLJS%2F20261204%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261204T203245Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCV%2BxBCBNEusA81%2FmPpwDFezeKEbwwzjY0%2BQuGxL5ttggIgaTtxYf5VbrNqFVyWUDhgNoUmmAtvPVVUNTc7YFyXQAEqiAQIg%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDMRDo6%2Bh3q4%2Bc4bDPircA0wsDCaaz87fonBnKt80hN3Yd7F89xF4sUjEbD1CKbDoASTH%2FRsBvHl0l5oaFdGuemTeKTcQ2WRChVF84ifbIC8S97Hs4B1EquYgU8nC0QPB6j5H6jQQuVwZAvZ12CuogdEnaeHBY6TrxN9fEgF0QGhAvgxN5OkK2McJuu5c8IWWRQ%2FZloiYMXf4ig35cxbv1m2U3a9vAazXn8PlEEZdLOVQPqAH65lOSwq4wjOoqkWgbgQlP0Hr02ElHsZcXaClrQswHoAKdw0tw3eNerd1z%2BCOzg3x0R%2BBeVdEnmylPlxulq1LW7AMG3D7XpocKXwg9BU2lgEJCpUlBcyUS3H1dCb3VFNUkmZyNe8MtYX3rlBgKKfg5uVlYbRMpEwShRnHTshm1YeettiuP11MsT1PYGkxdUipmZXMpTRzGh09Yd0%2BIEI%2FqBR6orwPNY59PqQJ86D90voFfYBPG37W0gNlYvgc68aINkEDgekcZLVcIYmgRvmSKYRRjlG2cDEcBic9z9o0d21V7F0pYrACHXQbGwWXtNZWcmoczmPxPvqHSgN4ATVpOyrxkt9yDcOxJpG5K4HAdwQ1jLou8zUWppwNsGuoFq2JgUFPSrmpU0nFThjPrsvi2BOQNHSP89LDMNaMzNgGOqUBNhCWcpZEmNDIJhfGPyGspZGs7bRbLgNRLHi704WoI1JS9eKsEKkkMDysi2zITHJgxXailQFQMNUjTr%2BgRpy9U65jq0blLyf4vcEMVsn0n289DDnKWQQ1s02fGFqRjEeZQf3ZvHO7hzkYB6vvySn8EkX6eSV%2Fg%2BIfh5HGjgxjpTOKwF%2Frae4ZFpSaeNJ2Dcvm%2BUtD1Lt6XbjPeyCzFShCPESfz5if&X-Amz-Signature=e251d50601a543508988934768ed8d58e1ea260a1ca7d8370cbc8990bfa81ca6&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

