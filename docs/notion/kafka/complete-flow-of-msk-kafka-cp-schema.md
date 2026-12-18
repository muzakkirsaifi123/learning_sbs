# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZOTG7AOY%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T173249Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEAgaCXVzLXdlc3QtMiJHMEUCIHJhvP8Z1bcPTssmW%2FBL4BaWkB6uKD%2Fh64TTjL%2FsaFNOAiEAupImrUrXOItauSm5P7rT%2FWlmj4qU%2Bp1trCc1kvI30IoqiAQI0f%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDBEDcZ3cb9vM%2B4qr7yrcA74UJ3pY4%2BycDxDQfp%2B6Fr4WD2cHhxYeSAk97vRq9VanWi4nAf7LVBlhteOWoK8gSQAtnkXo11mvaGajtvwByHEZeEtKDjtLBxXi2sBJI9WM6uxXqFCtpka4yVuG%2BwRqp%2BqraZwnrhmGE0hgVX2t0HJFvI89I0FNLDX%2BVoFFx4JPMlMEQiTZehVcZVyRyf4St%2BVJdHVns38Fhl%2BHuscmYfcNfXXeR%2B9dvwT1P010KRGDlzMz8Tu%2Bg5xFHd%2FiER%2Bh%2FfTZdjfC8aoAuzEe%2BNOW%2F0JbifQ7sMfcPSAD2ly7DFeJjfWhnActMVdovRmF4U%2F3NH04mjG9Xy%2FjoZy57kcryvobs0x4SlQVPMlU3tQ%2BTzy%2FH8G3i1x8wZEpv5I6PEj0%2FNNT%2BK1qfxvucVgw5QkWiI0I92yQsYdYpgXs9PVFhgZJnb6POmoB96xDzexQaisnONZKOlQ6lzz%2BNHyi7Lnyyv%2FxE2lovERUYjetXT58DhbY1uxY0RjBkP95rGVElqfwvsvBnq4MNCSpKAh4KvsAdeY0IyeUFi4EeVPEtkW1kjng%2FAc7hr%2FOhPwo6wL8mj7WtM3lErWpOCTgx0cLcqh%2BagieNs14z3Q%2BRhQQpkJDsnQsD%2BrCBsmNPF6P4ZltMNKnldkGOqUB5j47CnYpWGrHRcomWNBuQEHLpReAILV2Bb68sCaE%2FkAv5hjj6CfkcM13QpLsKJbsB22ggDgHtGghss8jnKMAQCpoJJcppQw31d7KB6YrJiNDNkAzscgt0S9%2BHBVvtfSY7awV440OIAjkL8o%2Bq5v4M1x3YDGeC%2BXyv0P7dGi1MnSJBi%2Fh%2BmQVmjzLKHUOZxvVOShAtPIb4K2n0SR8xy%2Bnekx2%2Fw62&X-Amz-Signature=96fc25469adb3d98011036c53d6151d10b9eecde9cb55f8a87a77aa9fa51f6f9&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=557950eeb8f7c4f0&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZOTG7AOY%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T173249Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEAgaCXVzLXdlc3QtMiJHMEUCIHJhvP8Z1bcPTssmW%2FBL4BaWkB6uKD%2Fh64TTjL%2FsaFNOAiEAupImrUrXOItauSm5P7rT%2FWlmj4qU%2Bp1trCc1kvI30IoqiAQI0f%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDBEDcZ3cb9vM%2B4qr7yrcA74UJ3pY4%2BycDxDQfp%2B6Fr4WD2cHhxYeSAk97vRq9VanWi4nAf7LVBlhteOWoK8gSQAtnkXo11mvaGajtvwByHEZeEtKDjtLBxXi2sBJI9WM6uxXqFCtpka4yVuG%2BwRqp%2BqraZwnrhmGE0hgVX2t0HJFvI89I0FNLDX%2BVoFFx4JPMlMEQiTZehVcZVyRyf4St%2BVJdHVns38Fhl%2BHuscmYfcNfXXeR%2B9dvwT1P010KRGDlzMz8Tu%2Bg5xFHd%2FiER%2Bh%2FfTZdjfC8aoAuzEe%2BNOW%2F0JbifQ7sMfcPSAD2ly7DFeJjfWhnActMVdovRmF4U%2F3NH04mjG9Xy%2FjoZy57kcryvobs0x4SlQVPMlU3tQ%2BTzy%2FH8G3i1x8wZEpv5I6PEj0%2FNNT%2BK1qfxvucVgw5QkWiI0I92yQsYdYpgXs9PVFhgZJnb6POmoB96xDzexQaisnONZKOlQ6lzz%2BNHyi7Lnyyv%2FxE2lovERUYjetXT58DhbY1uxY0RjBkP95rGVElqfwvsvBnq4MNCSpKAh4KvsAdeY0IyeUFi4EeVPEtkW1kjng%2FAc7hr%2FOhPwo6wL8mj7WtM3lErWpOCTgx0cLcqh%2BagieNs14z3Q%2BRhQQpkJDsnQsD%2BrCBsmNPF6P4ZltMNKnldkGOqUB5j47CnYpWGrHRcomWNBuQEHLpReAILV2Bb68sCaE%2FkAv5hjj6CfkcM13QpLsKJbsB22ggDgHtGghss8jnKMAQCpoJJcppQw31d7KB6YrJiNDNkAzscgt0S9%2BHBVvtfSY7awV440OIAjkL8o%2Bq5v4M1x3YDGeC%2BXyv0P7dGi1MnSJBi%2Fh%2BmQVmjzLKHUOZxvVOShAtPIb4K2n0SR8xy%2Bnekx2%2Fw62&X-Amz-Signature=0ed2062fbee315becb3a7b07fd96d933847e25ebe0ef8495473488d6cef64180&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=03026d15231b630e&x-notion-source=api)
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

