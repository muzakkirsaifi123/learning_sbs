# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663HOV4T3G%2F20261230%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261230T054139Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEB0aCXVzLXdlc3QtMiJGMEQCIDwLRSXa0Vg9FOJ6zXzDaHCvxsgSWLea1INvetEHz0RJAiAnR5kjGpW%2BlkrN5YU1zA3cUAVNd8xhCijbH74M9w8NwyqXBAjl%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMa3Iar43COCv%2B9jXcKusD5Qr8nrUwh3yh1LOkN%2BlJ%2BfgHEaUPKsyMrc2i8JbuRX4I6sXfg2APpLob%2B6EuQ9y0%2FsGLA6nJcVY5RPc8TKBWk6%2B4xLS4IdphqEouZa51%2F6rqqsz%2Bnx%2BQR5atf%2FA6%2Bq%2F2yzrrvus2BfOR%2Fa%2BmHn%2BCxRd973sm2jOyxDna8KD9TmdrMt0dRp1t%2FQXqTEff4L5LyEqMWDYGpicnuovKYwq%2BAzpELBf3MKDgYdTg1SMrpLMPDQ9g%2Fkw2zxN1jThd3eDD%2FcoAASpFE3BOkodc9FibS5dex2h6HLu9GZQ8SNcNAvTixOVdvrhvSFKn9aXdEfPF6YzSFZ%2FBqV1K5PWB0hHbVHdfwLtZduiNdLrFTj0kzav%2FSGZtnNuPmODEHwWeQYg%2FXHNmF101PjQ5MfIJsnrAdgEtc9YrYP0EiuSY%2BXoK8dAcQzSZXb3hJsexJAhcbQNlKGxTStJEXGE4E3PHdpp4FoBCbsy3MrcvIguPLv%2BUCm%2BSeugUR3xHIlyiQXIdYUJ0s3LPeLJxSQONhsNouuzmDBaYKSdUtl2d4lxF4rTmmqiPdeZbydIZxsz7e%2FMRkoYUkfvXsLueW%2BPDaZXkJ7xSEpqo6XTsYd%2F1u2AdYZ0yyOZULm%2BW8FiuF7%2FWbU6XKW1H1cKQvX7zPh2Vj6ow9I%2FS2QY6lwEsIeHhA8phZ1HvcDNT5pjyEYhiPFnDzOF2htghp7nUGzNujGfKKqGf7yXMJ0L9ljyHVQp2ZurGd39yas7yvmh0cbdBbI7PciBarvHJ9Cn2NDuighPkztdhkBKXiA0zMFrQhByQ3E9saEaXW%2Fvk%2F90nM11eUN2UkKmlIfbH5maODQMmKHDodInG1YjrZnlVhuJIo%2B1K55VF&X-Amz-Signature=33a916039f6a878d7bc73b025ab183d7107dc70d35d455a50ae94de912efea33&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9d29fa405a300720&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663HOV4T3G%2F20261230%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261230T054139Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEB0aCXVzLXdlc3QtMiJGMEQCIDwLRSXa0Vg9FOJ6zXzDaHCvxsgSWLea1INvetEHz0RJAiAnR5kjGpW%2BlkrN5YU1zA3cUAVNd8xhCijbH74M9w8NwyqXBAjl%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMa3Iar43COCv%2B9jXcKusD5Qr8nrUwh3yh1LOkN%2BlJ%2BfgHEaUPKsyMrc2i8JbuRX4I6sXfg2APpLob%2B6EuQ9y0%2FsGLA6nJcVY5RPc8TKBWk6%2B4xLS4IdphqEouZa51%2F6rqqsz%2Bnx%2BQR5atf%2FA6%2Bq%2F2yzrrvus2BfOR%2Fa%2BmHn%2BCxRd973sm2jOyxDna8KD9TmdrMt0dRp1t%2FQXqTEff4L5LyEqMWDYGpicnuovKYwq%2BAzpELBf3MKDgYdTg1SMrpLMPDQ9g%2Fkw2zxN1jThd3eDD%2FcoAASpFE3BOkodc9FibS5dex2h6HLu9GZQ8SNcNAvTixOVdvrhvSFKn9aXdEfPF6YzSFZ%2FBqV1K5PWB0hHbVHdfwLtZduiNdLrFTj0kzav%2FSGZtnNuPmODEHwWeQYg%2FXHNmF101PjQ5MfIJsnrAdgEtc9YrYP0EiuSY%2BXoK8dAcQzSZXb3hJsexJAhcbQNlKGxTStJEXGE4E3PHdpp4FoBCbsy3MrcvIguPLv%2BUCm%2BSeugUR3xHIlyiQXIdYUJ0s3LPeLJxSQONhsNouuzmDBaYKSdUtl2d4lxF4rTmmqiPdeZbydIZxsz7e%2FMRkoYUkfvXsLueW%2BPDaZXkJ7xSEpqo6XTsYd%2F1u2AdYZ0yyOZULm%2BW8FiuF7%2FWbU6XKW1H1cKQvX7zPh2Vj6ow9I%2FS2QY6lwEsIeHhA8phZ1HvcDNT5pjyEYhiPFnDzOF2htghp7nUGzNujGfKKqGf7yXMJ0L9ljyHVQp2ZurGd39yas7yvmh0cbdBbI7PciBarvHJ9Cn2NDuighPkztdhkBKXiA0zMFrQhByQ3E9saEaXW%2Fvk%2F90nM11eUN2UkKmlIfbH5maODQMmKHDodInG1YjrZnlVhuJIo%2B1K55VF&X-Amz-Signature=b39ad0ed92e85de8e8c887541ae8e613c644231e1ca0f3f069b773b63077536a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=ff06cefd496f75ed&x-notion-source=api)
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

