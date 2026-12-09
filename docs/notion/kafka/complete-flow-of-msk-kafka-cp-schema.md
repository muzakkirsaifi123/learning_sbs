# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466UFEAAKCE%2F20261209%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261209T033207Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECIaCXVzLXdlc3QtMiJHMEUCIGH8EkxzkX4cDqT3k2zXeEMcXUh%2FvJfUd6D9dR1l%2BobYAiEA2NrcVhTVnHlYKyECW5p7Xjx2zjsYsnRkK9CT6YLE5Q4qiAQI6v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDPQWZSvs%2FRzzrU5TQircA2SwUA2UrnotVLC7cy1YdJWmRzApCWr5fn3FMdbW0klcbUnF%2BKNuXNZAqZBz0j6vQjFor2DG50k0c315E%2BtmGqLk6V7bbZvv2DqecO56zH2amnoz%2BSbOqidBElmoG1IOjT42%2BpJOaBUzFIoxJ9nHsKBpJIql4NfdwGZQ2sfkvCCl933n0s4nJu04k5NKNCjQDe49h97VjfPgkKtgKbnMvkOn0CMkq2aYZ3kka5DBH15O2snfNPxKveALtOz0Ns%2BnJDKrYHL%2B%2BrGvig53jkKplB7CAqlGQQqh08nA6o7MWwF%2FbxGEfiskysIBWWan%2B08ASuefdscYVyLwZzVBnSlzi7W4Y2ERWQS53kPulVNzCXBbmWpNQSw7%2BCxbRWRFsJRRKFsvC2rUG9atktWg9sZgYmuq8K9ivvtB2ipxQ5YBCsBkEvLpOhxyqNMF6NBasMDUCN4prc1Ob%2BwKYYH5HBa51V0SgxXVMKE3%2Bslwe9KXnDYhZGzQ97c2LdLsFhnokD3PQ9uDhamTOMEntfYtdX6sLyk4I9HyEQySgbPNMrppnn2xxPVvTLd49fzrMo%2F6chiZgTJzRlgAdI08BCmB2fWcH3DK2dtSxdllQSP5lFZ3%2ByfnnUwy8ibO8TuVwNPoMJ3e4tgGOqUBTLHHnF9imRPKVoUDJnZk3hz2zF1QsnJJhiqLgY2l4Y2fX39Y9hBKRwTK%2F%2FTEVdTQ0BswUM1Af%2F9Iz0OB0fakWvymN3FMdvw4%2FB0238cpjAvg7%2FOWJp04aHPZ2JKWfwu3V8t9QbYZfXw8YBETXuIxxY%2Bnk4bMfCfjONamZyfzF%2F5rrUoBwVrHDXJu3H5ZRnanjiAmNdseqJTn97lPZefMJEEV8Zqq&X-Amz-Signature=1162ec82430a4080952e229faf5516d2c08ea7c7cfdbf769014b27a7a414972c&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466UFEAAKCE%2F20261209%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261209T033207Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECIaCXVzLXdlc3QtMiJHMEUCIGH8EkxzkX4cDqT3k2zXeEMcXUh%2FvJfUd6D9dR1l%2BobYAiEA2NrcVhTVnHlYKyECW5p7Xjx2zjsYsnRkK9CT6YLE5Q4qiAQI6v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDPQWZSvs%2FRzzrU5TQircA2SwUA2UrnotVLC7cy1YdJWmRzApCWr5fn3FMdbW0klcbUnF%2BKNuXNZAqZBz0j6vQjFor2DG50k0c315E%2BtmGqLk6V7bbZvv2DqecO56zH2amnoz%2BSbOqidBElmoG1IOjT42%2BpJOaBUzFIoxJ9nHsKBpJIql4NfdwGZQ2sfkvCCl933n0s4nJu04k5NKNCjQDe49h97VjfPgkKtgKbnMvkOn0CMkq2aYZ3kka5DBH15O2snfNPxKveALtOz0Ns%2BnJDKrYHL%2B%2BrGvig53jkKplB7CAqlGQQqh08nA6o7MWwF%2FbxGEfiskysIBWWan%2B08ASuefdscYVyLwZzVBnSlzi7W4Y2ERWQS53kPulVNzCXBbmWpNQSw7%2BCxbRWRFsJRRKFsvC2rUG9atktWg9sZgYmuq8K9ivvtB2ipxQ5YBCsBkEvLpOhxyqNMF6NBasMDUCN4prc1Ob%2BwKYYH5HBa51V0SgxXVMKE3%2Bslwe9KXnDYhZGzQ97c2LdLsFhnokD3PQ9uDhamTOMEntfYtdX6sLyk4I9HyEQySgbPNMrppnn2xxPVvTLd49fzrMo%2F6chiZgTJzRlgAdI08BCmB2fWcH3DK2dtSxdllQSP5lFZ3%2ByfnnUwy8ibO8TuVwNPoMJ3e4tgGOqUBTLHHnF9imRPKVoUDJnZk3hz2zF1QsnJJhiqLgY2l4Y2fX39Y9hBKRwTK%2F%2FTEVdTQ0BswUM1Af%2F9Iz0OB0fakWvymN3FMdvw4%2FB0238cpjAvg7%2FOWJp04aHPZ2JKWfwu3V8t9QbYZfXw8YBETXuIxxY%2Bnk4bMfCfjONamZyfzF%2F5rrUoBwVrHDXJu3H5ZRnanjiAmNdseqJTn97lPZefMJEEV8Zqq&X-Amz-Signature=4c8d294b9fb027ba60f32528ddc9dccaf195744029ceae1b49764b264986ece3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

