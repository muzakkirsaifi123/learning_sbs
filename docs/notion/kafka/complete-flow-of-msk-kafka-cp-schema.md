# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664HF6DYKF%2F20261129%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261129T063805Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDYaCXVzLXdlc3QtMiJIMEYCIQDlK3jHNVfvMh9ZzG3%2BKrZAu0v5jcdmb5ijjXm5zc1y0AIhANXp8AhoN2dtqefyfEVKpa8H6vrd%2FRkO44QXBGammx%2B1KogECP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgxKLM5E2jBIGpMr2swq3AOASPHTIRK5LFsHl%2BIF722EhKn671JXZDSwLtoMKvwE%2B2ExDG7ywIdO2UQN09%2Bcs6hasejYYM9tDjiFpMXNc6K%2BeTkefCP7zNaA4f76K3PbmUJ5FukRLLyJr7N4Q7kNfZftcEw1%2B%2BWmPZ9av3pPGNj2SKS2g94serHfCAfmoSOBGZTQOz235hLb0O6JaN7IEQ5da0bEEQRhQMo4Ax%2FfXS7iyg1EfA5pux8L1vvqrlH2EQzvtd3TfmR1M%2FKF%2BFXqcLMd5Ws909bb3QorJtLUJsLcYBX9q%2BXoPAiyv2e6IDYT4zWSY06Qoy1%2FTHChz%2FUEKunwbAbyyqSs0VDJBCSmvHgkay9e56xdHqty9SvEl7%2BdQ4okJ%2FguplDslcGuYaOjO9lrZF7HqREAcuja4FlWof%2BBpUYmcd7L5ERQX%2F2FyNSfVjHayQ19heWkRw6XCaagqcPJlU0hugv4ZdSMG38JhvD0zLUiGCmF5gWoVh4REr4dLEy6yQ3SdUBNSUdrzkRb6mrC5MvJ4XvNQf9ciOjRzjkQqphN%2FDQcvYNyIySZTlGkyG083WuubhGoEQtPDGZm9KdrUG40H9OTjsAjofW4omS2mVfDzknp9CjssFyUzxf%2Bz511dS8B%2BrLiW1QwoTC7%2Fa7YBjqkAWCdHG7tsVZxoPR%2BxolIXJeZP4oXh1gx7InPnsk9SrdrsZ%2FmE%2FAffpFhSPNHZTnrRuGsBcuoHtYN2RddZ%2BiupxA2PhOhBuRThCXwE24J69FQgqvWchtUxT0n%2Foybd0PaC6h3xmA5OPvP35QW4nOvG9oqHUzhqJ3gKxtNvcxtJ2wqq6OLxF5pY%2BQ%2F4mxTgH2vyi1XvAgfKtRFtBzD3c39FAutaRgh&X-Amz-Signature=b8d2c32a865e361a5ebda944e4dc23cbbcbb34c74a9d3fda5bc950b67efd68d9&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664HF6DYKF%2F20261129%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261129T063805Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDYaCXVzLXdlc3QtMiJIMEYCIQDlK3jHNVfvMh9ZzG3%2BKrZAu0v5jcdmb5ijjXm5zc1y0AIhANXp8AhoN2dtqefyfEVKpa8H6vrd%2FRkO44QXBGammx%2B1KogECP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgxKLM5E2jBIGpMr2swq3AOASPHTIRK5LFsHl%2BIF722EhKn671JXZDSwLtoMKvwE%2B2ExDG7ywIdO2UQN09%2Bcs6hasejYYM9tDjiFpMXNc6K%2BeTkefCP7zNaA4f76K3PbmUJ5FukRLLyJr7N4Q7kNfZftcEw1%2B%2BWmPZ9av3pPGNj2SKS2g94serHfCAfmoSOBGZTQOz235hLb0O6JaN7IEQ5da0bEEQRhQMo4Ax%2FfXS7iyg1EfA5pux8L1vvqrlH2EQzvtd3TfmR1M%2FKF%2BFXqcLMd5Ws909bb3QorJtLUJsLcYBX9q%2BXoPAiyv2e6IDYT4zWSY06Qoy1%2FTHChz%2FUEKunwbAbyyqSs0VDJBCSmvHgkay9e56xdHqty9SvEl7%2BdQ4okJ%2FguplDslcGuYaOjO9lrZF7HqREAcuja4FlWof%2BBpUYmcd7L5ERQX%2F2FyNSfVjHayQ19heWkRw6XCaagqcPJlU0hugv4ZdSMG38JhvD0zLUiGCmF5gWoVh4REr4dLEy6yQ3SdUBNSUdrzkRb6mrC5MvJ4XvNQf9ciOjRzjkQqphN%2FDQcvYNyIySZTlGkyG083WuubhGoEQtPDGZm9KdrUG40H9OTjsAjofW4omS2mVfDzknp9CjssFyUzxf%2Bz511dS8B%2BrLiW1QwoTC7%2Fa7YBjqkAWCdHG7tsVZxoPR%2BxolIXJeZP4oXh1gx7InPnsk9SrdrsZ%2FmE%2FAffpFhSPNHZTnrRuGsBcuoHtYN2RddZ%2BiupxA2PhOhBuRThCXwE24J69FQgqvWchtUxT0n%2Foybd0PaC6h3xmA5OPvP35QW4nOvG9oqHUzhqJ3gKxtNvcxtJ2wqq6OLxF5pY%2BQ%2F4mxTgH2vyi1XvAgfKtRFtBzD3c39FAutaRgh&X-Amz-Signature=f9aad0fde4c787812a6e84d186c3229bcd417c265d28394f10b8a5fe32e84817&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

