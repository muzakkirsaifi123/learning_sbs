# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466UEGAQEQ6%2F20261129%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261129T235127Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEgaCXVzLXdlc3QtMiJHMEUCIQD6xOK%2FALIRuUJF%2Bw75Tdpy4aCdnFjW%2FV1CTh5xHXUPzQIgXf1TomP82ATAQMuF8eb2yp3RPWvCPf44UQGH9QYrFsAq%2FwMIEBAAGgw2Mzc0MjMxODM4MDUiDKN%2F%2FgMYQZojt7VwgSrcA3mBPC4E6B83cNd8hxgyQ%2FA6EN3WeWjyQ%2BAiR2WpQFepYJD1zWmsT4W9rGXx%2BLRzcDDF6iIot2Uwjb7zGXA6Scl1Yx4lxFPrOseUGELD%2FUWAhY7JZauyWX%2BCxqY1dBufVBXLGFT5fNRAxdZ9%2B1bWwo0FHsx2d7THe1OorueL23FVi%2BLc%2BBj3oTT01Me0Rp6kQiXH00J%2BuQKYaf9ZnkU0QPXpVLJga5hqZXTtnD2lRRKOiEGsdRKBJR2xWyspTFoStnYXX%2FL61OZQvsGkrfZyFfISnoZ0pJjikz33pUiA8mMJsPLc6Lq2XhGjJUeNlAv7mOcBKH%2FR6QyG3Zn2Giz3Mszk5WaCfEOyQWRX%2BB0NKP%2BAs9x2%2BJPLQB1g6PQgdRJr22mbcjZmiLojj%2BjZfEeqhT%2FeClZp1tPFO9oBEB5kwzpm15X5h1Mh40uzqMGYtbyxAOTZaQXi9w7A5CpoWOf3xnSWMb1FKlSDoUlPQTgYiaMZ5VDN5sj0f8C3rcTRHZBPolDiCNzYeotO0zGfzhyGuT%2F6%2FGAbUGgQ78L7lux4RaDYPUgx3HGwjKs079Vsnx%2Bj20SDYjHBtBt0RUOO2qvvdVwSPU8psp%2BPgjl3RdvIeeoNH0fc6PYEKBzSSmbLMLXqstgGOqUBDjLmCcZnMuu3A6MXXwiEfAyonwx6bbLyK7uFOOY1qG4EqfLHmVcn7n2NzuYL9WgU7esEdnIiiGjQh1ZGQfkdltIw8KmKHZ3qGBTOL941qgKIY480ru1CPGujnnwq7wTSZCqgtf32i%2FZ3smwUycjESAE2L8nZ%2BuRLd3avV8rsoHav7fuPIxD5Enpd8IgIoyMJwzG6ZgnaDme5xYGsgyr8rHwo9g2c&X-Amz-Signature=96297e3c9cc4a9cd749b0627fc6da0a51bcec1379ebee4aaa9a9e7abcd39ccf7&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466UEGAQEQ6%2F20261129%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261129T235127Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEgaCXVzLXdlc3QtMiJHMEUCIQD6xOK%2FALIRuUJF%2Bw75Tdpy4aCdnFjW%2FV1CTh5xHXUPzQIgXf1TomP82ATAQMuF8eb2yp3RPWvCPf44UQGH9QYrFsAq%2FwMIEBAAGgw2Mzc0MjMxODM4MDUiDKN%2F%2FgMYQZojt7VwgSrcA3mBPC4E6B83cNd8hxgyQ%2FA6EN3WeWjyQ%2BAiR2WpQFepYJD1zWmsT4W9rGXx%2BLRzcDDF6iIot2Uwjb7zGXA6Scl1Yx4lxFPrOseUGELD%2FUWAhY7JZauyWX%2BCxqY1dBufVBXLGFT5fNRAxdZ9%2B1bWwo0FHsx2d7THe1OorueL23FVi%2BLc%2BBj3oTT01Me0Rp6kQiXH00J%2BuQKYaf9ZnkU0QPXpVLJga5hqZXTtnD2lRRKOiEGsdRKBJR2xWyspTFoStnYXX%2FL61OZQvsGkrfZyFfISnoZ0pJjikz33pUiA8mMJsPLc6Lq2XhGjJUeNlAv7mOcBKH%2FR6QyG3Zn2Giz3Mszk5WaCfEOyQWRX%2BB0NKP%2BAs9x2%2BJPLQB1g6PQgdRJr22mbcjZmiLojj%2BjZfEeqhT%2FeClZp1tPFO9oBEB5kwzpm15X5h1Mh40uzqMGYtbyxAOTZaQXi9w7A5CpoWOf3xnSWMb1FKlSDoUlPQTgYiaMZ5VDN5sj0f8C3rcTRHZBPolDiCNzYeotO0zGfzhyGuT%2F6%2FGAbUGgQ78L7lux4RaDYPUgx3HGwjKs079Vsnx%2Bj20SDYjHBtBt0RUOO2qvvdVwSPU8psp%2BPgjl3RdvIeeoNH0fc6PYEKBzSSmbLMLXqstgGOqUBDjLmCcZnMuu3A6MXXwiEfAyonwx6bbLyK7uFOOY1qG4EqfLHmVcn7n2NzuYL9WgU7esEdnIiiGjQh1ZGQfkdltIw8KmKHZ3qGBTOL941qgKIY480ru1CPGujnnwq7wTSZCqgtf32i%2FZ3smwUycjESAE2L8nZ%2BuRLd3avV8rsoHav7fuPIxD5Enpd8IgIoyMJwzG6ZgnaDme5xYGsgyr8rHwo9g2c&X-Amz-Signature=0249b119dedab41463f2f7c1619dc79d6137e4f3ce452413993d12ca8a2cbb7a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

