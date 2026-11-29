# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZDCNVOVC%2F20261129%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261129T173200Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjED0aCXVzLXdlc3QtMiJIMEYCIQDWMyjPrBffrqNFvTZCpezgXItGrRaM1sVJrNv1VQAn%2FQIhAKONm8ARaJxdzsA2XCNImi%2BQZ%2BGBiYHA3U4pYXw7cMBiKv8DCAUQABoMNjM3NDIzMTgzODA1IgyjeUjHtdQBGmxik%2F8q3AMHriybnOquXl3TGheirekMxz5%2Fr7xOAJn3%2B7Gi9ViSyQygo%2FK2STsQGhsAPIvalESlMs9wsWD75asO8VyM1PCdHqACyqUJlDzuMnk7xiXclSE7bct4SoKJfBjpKheU%2BxlGcRgYxbkTba5KGFHPaSd5ROshw%2B4Yf82MtzHqQURbmxGMKZzB%2FjbPK%2BnFJN6A%2Bn%2FQGIvNkIf1yxVUpuSyKJCSURz6OknyN5TBKy5wBKoALBewAWGlwl%2BqJBjFAWEEqHe0tvOC9o1nbq9C8PYa7ThMELi8diltsGIU7Ncskrdfk3SePiS4VtPWpfgdFd8DYb5%2BTULp8cD2eFAS5xNRe%2FgLP6mW2ljkwCRJoNo8XoPNxNfd1ggnjBmAfhxkoZMdF9DUfQ%2BAUle6wleQDyKzj2XSbI4IRk3FbLQdsJYk68c748F1feXkCmAaLSesriN7fODbjfNFE1%2Fm6y%2BlMdxXalpc%2FogIk0UPgM%2FHD70Yob35ZulsZ%2FqVkdxA6qshfEsZ5L5WiJZJ1VoGuT5Gzx5iv9i6gnqUya%2Bq3Dp9h3Z3mDPDEU2PkM5B9MZR0oFDCuKzmGoFC3lX1rZ%2FYsvepyihoSAnMARoejMeb5ViKdi1kURQI595jq9SwJUaOI295DCLsLDYBjqkAcOghiA2wYnmzcyFgvgASpmoZrZunq%2F%2BrUm7L3zH0htQK0cyXZwGv1NbgaMzRDp%2Fz0y7xnQsAjw8dlGpEuToblpyrw5L2K9TIO4u1NZef4t0ze9WKoc9ZMvdZNivMbSiw6FeeniVjxMQ6wjZ5WdWsXgt5C8GjUtqy2fhJtf7My2JpFElhpB%2FAxoG%2F7PEaFLEd4lsZsfGaklyrFT9t2ldOgzlWqRm&X-Amz-Signature=9928095656035ac1acc48ab47c380cda5267631f72b4cd7db270d67e3574a40a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZDCNVOVC%2F20261129%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261129T173200Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjED0aCXVzLXdlc3QtMiJIMEYCIQDWMyjPrBffrqNFvTZCpezgXItGrRaM1sVJrNv1VQAn%2FQIhAKONm8ARaJxdzsA2XCNImi%2BQZ%2BGBiYHA3U4pYXw7cMBiKv8DCAUQABoMNjM3NDIzMTgzODA1IgyjeUjHtdQBGmxik%2F8q3AMHriybnOquXl3TGheirekMxz5%2Fr7xOAJn3%2B7Gi9ViSyQygo%2FK2STsQGhsAPIvalESlMs9wsWD75asO8VyM1PCdHqACyqUJlDzuMnk7xiXclSE7bct4SoKJfBjpKheU%2BxlGcRgYxbkTba5KGFHPaSd5ROshw%2B4Yf82MtzHqQURbmxGMKZzB%2FjbPK%2BnFJN6A%2Bn%2FQGIvNkIf1yxVUpuSyKJCSURz6OknyN5TBKy5wBKoALBewAWGlwl%2BqJBjFAWEEqHe0tvOC9o1nbq9C8PYa7ThMELi8diltsGIU7Ncskrdfk3SePiS4VtPWpfgdFd8DYb5%2BTULp8cD2eFAS5xNRe%2FgLP6mW2ljkwCRJoNo8XoPNxNfd1ggnjBmAfhxkoZMdF9DUfQ%2BAUle6wleQDyKzj2XSbI4IRk3FbLQdsJYk68c748F1feXkCmAaLSesriN7fODbjfNFE1%2Fm6y%2BlMdxXalpc%2FogIk0UPgM%2FHD70Yob35ZulsZ%2FqVkdxA6qshfEsZ5L5WiJZJ1VoGuT5Gzx5iv9i6gnqUya%2Bq3Dp9h3Z3mDPDEU2PkM5B9MZR0oFDCuKzmGoFC3lX1rZ%2FYsvepyihoSAnMARoejMeb5ViKdi1kURQI595jq9SwJUaOI295DCLsLDYBjqkAcOghiA2wYnmzcyFgvgASpmoZrZunq%2F%2BrUm7L3zH0htQK0cyXZwGv1NbgaMzRDp%2Fz0y7xnQsAjw8dlGpEuToblpyrw5L2K9TIO4u1NZef4t0ze9WKoc9ZMvdZNivMbSiw6FeeniVjxMQ6wjZ5WdWsXgt5C8GjUtqy2fhJtf7My2JpFElhpB%2FAxoG%2F7PEaFLEd4lsZsfGaklyrFT9t2ldOgzlWqRm&X-Amz-Signature=44e81e5e65a23d16f78032f20628acf3be9281eced7eab09b1fb4b1c4be12928&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

