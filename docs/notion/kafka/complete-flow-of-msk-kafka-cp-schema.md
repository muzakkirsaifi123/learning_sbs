# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QUOZJDA5%2F20261230%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261230T135431Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECQaCXVzLXdlc3QtMiJGMEQCICHmBg6GHF9nu%2BR3woYYuDYGMUspHncfKIh%2FYYNmgVdmAiBcKkXK%2B3Ot77Erm%2FMpASijJmcdP9NAqS5uECmMr7pr0yqXBAjt%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMHVBlIF3KLxQjwgKEKusDoGHwJsGEfzQ%2B%2F7HmX6e8CMSE8z16vD0jy%2BI2ktDayPWNp7n3Vm8Xw0aksIkJFgR67l%2FS3syfjbSHMY7GaPFZyQa8C7V81QXi3wjxAkukZCUvej4BwKA2IQnbfz7lLJ3c8AI%2BE7zDpNDW8L0jk2w3pX3FDWaCfCCHg%2B1Xk2YZoQCexctg2o53pFq3kbt4pKaI%2BpUSpb0futFiDK3o8Qi6Lw9XVAeTJ9Ys%2FePNgT5SMvO7TValUT%2Bi5RfDPGGVrmEjaUCEjx%2FvTzvYC%2Biq21sI7fGB7DQmMdQvDHaKz2R54gFxBpR5FAU1YuUcDWGyd2vZJzEMLJXMm4mpNuxaBLOmoXUJbGvBrth8Dh4Ot6U8Tun4AVQK%2B0VHELAduTlNQS9fpG8bFd8jtSb8EQIXw38cKYjebp1FEvMZi60q98bZ%2BQcHtt8nBBprO4IAH8t%2BdI6Kv9GRbyIM4ANXuS%2FBILpac%2FYeWBhMWPVXi4Ni22nCkTpJ6f4M08RbsG9jMo3EH2yJUTop3dFHjsPPEUYWHEIfMvvOkgOeMOjQbeIDp9MoFtiLRwmmZXDLzqykL0rs0NUCa3Ep3d7H5cFA3DvSfLmJjXbu6uhceaufq4HXDsqwRzJxIv%2FfKRr%2BmavT%2F%2BWRJF%2B6xrTCRFmEwIaluL0w7OLT2QY6lwH6fcRnfSNsn30ySnzVJIOjcTRwcbANDGIfedfE93LzW4FBSQo71Bx5q%2B3zVLQOlam52sPy6cyv%2BHMa%2BJkK%2BRygGH%2B1smh%2Bss1sruObdkLvbZKmPeA%2FH%2FjwOL%2BYmMWpXOFxr%2FPMz750wZJLpfH46duol%2F6RZwuqCZtg8xPdZt5ITOFJ6IxebDNdTVptn5JHjEGz6WhM3y2x&X-Amz-Signature=e3d37a10cb8ef3a97d133146a1e2d4f6b74a7bc0507365ec30c7193e0d92be3d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=44eed716241301f5&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QUOZJDA5%2F20261230%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261230T135431Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECQaCXVzLXdlc3QtMiJGMEQCICHmBg6GHF9nu%2BR3woYYuDYGMUspHncfKIh%2FYYNmgVdmAiBcKkXK%2B3Ot77Erm%2FMpASijJmcdP9NAqS5uECmMr7pr0yqXBAjt%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMHVBlIF3KLxQjwgKEKusDoGHwJsGEfzQ%2B%2F7HmX6e8CMSE8z16vD0jy%2BI2ktDayPWNp7n3Vm8Xw0aksIkJFgR67l%2FS3syfjbSHMY7GaPFZyQa8C7V81QXi3wjxAkukZCUvej4BwKA2IQnbfz7lLJ3c8AI%2BE7zDpNDW8L0jk2w3pX3FDWaCfCCHg%2B1Xk2YZoQCexctg2o53pFq3kbt4pKaI%2BpUSpb0futFiDK3o8Qi6Lw9XVAeTJ9Ys%2FePNgT5SMvO7TValUT%2Bi5RfDPGGVrmEjaUCEjx%2FvTzvYC%2Biq21sI7fGB7DQmMdQvDHaKz2R54gFxBpR5FAU1YuUcDWGyd2vZJzEMLJXMm4mpNuxaBLOmoXUJbGvBrth8Dh4Ot6U8Tun4AVQK%2B0VHELAduTlNQS9fpG8bFd8jtSb8EQIXw38cKYjebp1FEvMZi60q98bZ%2BQcHtt8nBBprO4IAH8t%2BdI6Kv9GRbyIM4ANXuS%2FBILpac%2FYeWBhMWPVXi4Ni22nCkTpJ6f4M08RbsG9jMo3EH2yJUTop3dFHjsPPEUYWHEIfMvvOkgOeMOjQbeIDp9MoFtiLRwmmZXDLzqykL0rs0NUCa3Ep3d7H5cFA3DvSfLmJjXbu6uhceaufq4HXDsqwRzJxIv%2FfKRr%2BmavT%2F%2BWRJF%2B6xrTCRFmEwIaluL0w7OLT2QY6lwH6fcRnfSNsn30ySnzVJIOjcTRwcbANDGIfedfE93LzW4FBSQo71Bx5q%2B3zVLQOlam52sPy6cyv%2BHMa%2BJkK%2BRygGH%2B1smh%2Bss1sruObdkLvbZKmPeA%2FH%2FjwOL%2BYmMWpXOFxr%2FPMz750wZJLpfH46duol%2F6RZwuqCZtg8xPdZt5ITOFJ6IxebDNdTVptn5JHjEGz6WhM3y2x&X-Amz-Signature=9a73402516ea8a3a1fe932511c92841d747e67ff742608bdfc9459a3fe6e7a02&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=ef7b815af2a9df67&x-notion-source=api)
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

