# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664SWXQBET%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T042355Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECsaCXVzLXdlc3QtMiJGMEQCIDmi4oZucFZf%2Fi%2B5ZBue9lOQkCcv9QRqDYd2FkA5JALOAiBYkAQALV9FRAJzS%2B86rBWBmq4eITwd8mufXi0VkJvcACqXBAj0%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMDtn9ZbD8ACtD1XFNKusDKd8%2BWOOy%2BJOqq%2BbZo23U%2FmYRZtkWqif1JrR5YGY9wXVT5%2BPiBKlsjUB%2FTL4Wh%2BOIv%2FrFV%2B44uTs4Xg2uajKJOmp3z7hu02Mqr747Y3TL0RdsmD7h2Xwawn2uCOkHY8sdZm0ytfNuyALUYzZ5ov1QQBwUF4JryfCJrd1iApxgGdIKVoo0J2g8mGazh6qNPjF6DyIzU0y6xmx7sNmSZOLDOLKvKwtnICgA8e02RlaCPh%2B%2FvKhwuEMszV4PoX94mrTN2DtfktDikQEI7WQWhfHHNDu%2FumC%2Bo4VOfiTmWnGIJ0l9M34gF871ouipSPH%2FwKVY2n8NRx2gSbIjf92Umm51hHv8oDsSIeO5FWJ%2BRBKlokFSZHm%2BuXZpIatIf2OaOMsT0gvJRsHB%2BwdkNIVtjz5z8c2KOXmRs%2FL8XcpctBp%2Fp2jYJc9U7CZbgRN15is3F2mhthnnvda6Mz9Yx6K6X3LaYoRiWf2%2BaMjsEE4vQ5b9ymtUb05K8rpCxoiT2fMSs4uB2fQXE0unizQ6G6BK60prVYgsXMGFoTZpVDnJ%2BgQ9aRwdG2jiIkH4U2lzyJKv16jfM5pyNLC4IYvmbJN56xMUO3GfnKmNH4qyhkybpd37Jk9VEQ57iXxtLkXKyGw9tkRxskfaefsRnYApwhYwx5Cd2QY6lwHXLKbvVH1GPvRWP94kUcQLestxhxkyb6GOpY9cDKOLo2oZECG9NwKiZfUXvuAKvcAI%2FqM%2BtJfK9%2FUzk90TzRiM3CHEp6V1%2F8CRUzUNA96K%2FYah34tYrHgUJq4BjLNF%2FIYvxanr8V60XhI4UppuF1avcxWRr7EVM%2B5lPNNClzaoGe92zTKFFjSKXfp3Un47%2FNe%2FGI1DE8m1&X-Amz-Signature=806254ef7ef3d1f59c8572e95ef0b9f8a98a4cee49e6c8c7f961530c729454bf&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=cd3a8fd97c40b636&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664SWXQBET%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T042355Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECsaCXVzLXdlc3QtMiJGMEQCIDmi4oZucFZf%2Fi%2B5ZBue9lOQkCcv9QRqDYd2FkA5JALOAiBYkAQALV9FRAJzS%2B86rBWBmq4eITwd8mufXi0VkJvcACqXBAj0%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMDtn9ZbD8ACtD1XFNKusDKd8%2BWOOy%2BJOqq%2BbZo23U%2FmYRZtkWqif1JrR5YGY9wXVT5%2BPiBKlsjUB%2FTL4Wh%2BOIv%2FrFV%2B44uTs4Xg2uajKJOmp3z7hu02Mqr747Y3TL0RdsmD7h2Xwawn2uCOkHY8sdZm0ytfNuyALUYzZ5ov1QQBwUF4JryfCJrd1iApxgGdIKVoo0J2g8mGazh6qNPjF6DyIzU0y6xmx7sNmSZOLDOLKvKwtnICgA8e02RlaCPh%2B%2FvKhwuEMszV4PoX94mrTN2DtfktDikQEI7WQWhfHHNDu%2FumC%2Bo4VOfiTmWnGIJ0l9M34gF871ouipSPH%2FwKVY2n8NRx2gSbIjf92Umm51hHv8oDsSIeO5FWJ%2BRBKlokFSZHm%2BuXZpIatIf2OaOMsT0gvJRsHB%2BwdkNIVtjz5z8c2KOXmRs%2FL8XcpctBp%2Fp2jYJc9U7CZbgRN15is3F2mhthnnvda6Mz9Yx6K6X3LaYoRiWf2%2BaMjsEE4vQ5b9ymtUb05K8rpCxoiT2fMSs4uB2fQXE0unizQ6G6BK60prVYgsXMGFoTZpVDnJ%2BgQ9aRwdG2jiIkH4U2lzyJKv16jfM5pyNLC4IYvmbJN56xMUO3GfnKmNH4qyhkybpd37Jk9VEQ57iXxtLkXKyGw9tkRxskfaefsRnYApwhYwx5Cd2QY6lwHXLKbvVH1GPvRWP94kUcQLestxhxkyb6GOpY9cDKOLo2oZECG9NwKiZfUXvuAKvcAI%2FqM%2BtJfK9%2FUzk90TzRiM3CHEp6V1%2F8CRUzUNA96K%2FYah34tYrHgUJq4BjLNF%2FIYvxanr8V60XhI4UppuF1avcxWRr7EVM%2B5lPNNClzaoGe92zTKFFjSKXfp3Un47%2FNe%2FGI1DE8m1&X-Amz-Signature=057e7e7013b087cd4d69748febeb2ce54c922214bf76b405494bf1671b7b3452&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=5edf35128af70347&x-notion-source=api)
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

