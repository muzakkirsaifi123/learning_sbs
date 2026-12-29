# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WVZTWPOI%2F20261229%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261229T170122Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEA4aCXVzLXdlc3QtMiJHMEUCIDSv%2FzO5gCba4tGLxfmuUkqeKMpDl6Y6%2FGMjGXi0E5tfAiEAvgk%2BIwtsf5%2FaWzTlgcakfPLr4X%2FMcW3Ik2uC5mLKN5UqlwQI1v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDIZy8PE1MDsC1XEcyirrA6UFWG9KYjpCMLFbW0xAyyKzTJzSfF8eoBk5o7yCJEEd7wrgF81SO5RPBIG834Hn6Uaz1HbUtceokuGo19r79EO28Q8dTakg%2BdgSkUVbBVC%2F1z45Kie3P1UfZGtANWtP1aZGOvepYN61Q3uwQpKhUUvkkWLzHObO9poPfOAt%2BMM%2BDPZH6C20jQKrdcCG%2BUHUubPZ11QtVYN8fYo1digc49V5DrqDf%2BVxAhQNo346JbMe4bshpdggdaT3xFYz%2BQLHe8p1MED1EmrSfs0ILLysq4iKjxFVIFpofuGvtKGn07EkFC8VhnJ4SnGhNFxbkoKLVIaft6Qno5k9qFK%2F0SqlR0zU2xuwtG783%2BWiLI7qFMKppfdlwEgKAE%2Bfy5gjfXvzTScbw8lv5Vt3jpYkNkvLXkFtkCKGJW1lpDiXk8VTuNIbWfj90K8U2SzjIL5J2udDEVsdG7cUXzK9F5JUr6NJanblDiH9wWg0QCjQn3vcHC1SWPrjLFmJPg6B%2FYF57fQxNM%2BO03NNLlmFwJJvr9gaSFCK3ItQ05rcrtrzYWvT5RUAuj9OghQX5%2BfCmL2agIB6KlTji5rXhRmy8BxLjtBPsgn5cj4Tnn98y2S3bsnYvWb%2F9MKXh0ZA9m6lIvV0MAahOMjNWgQtl5C6NrrdMNvoztkGOpYBPyD79NfW7xmjSvhp0o0FzrVRW5iPwMbYX6FStvEx8faRHWo7olfG%2Bw8Hoc%2Bo6DzzXJ3Y0kO10fjUAtu3dLJwP9%2FGPt3nODQHZyNMCcq%2F56OZMnppi688z9yFirPaSLtKiqe%2Bc5TXeukU77YXU8my4ini%2B3es3K2rQfFxqyAfvoFENkStyuOI7I1y2r2pPZoJyD8q1Y9T&X-Amz-Signature=9799a28d22d1f1d3b9c98fd1b244d2c3151411bbdff587e979b318f9e8a787df&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=89ed51d1f20ca257&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WVZTWPOI%2F20261229%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261229T170122Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEA4aCXVzLXdlc3QtMiJHMEUCIDSv%2FzO5gCba4tGLxfmuUkqeKMpDl6Y6%2FGMjGXi0E5tfAiEAvgk%2BIwtsf5%2FaWzTlgcakfPLr4X%2FMcW3Ik2uC5mLKN5UqlwQI1v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDIZy8PE1MDsC1XEcyirrA6UFWG9KYjpCMLFbW0xAyyKzTJzSfF8eoBk5o7yCJEEd7wrgF81SO5RPBIG834Hn6Uaz1HbUtceokuGo19r79EO28Q8dTakg%2BdgSkUVbBVC%2F1z45Kie3P1UfZGtANWtP1aZGOvepYN61Q3uwQpKhUUvkkWLzHObO9poPfOAt%2BMM%2BDPZH6C20jQKrdcCG%2BUHUubPZ11QtVYN8fYo1digc49V5DrqDf%2BVxAhQNo346JbMe4bshpdggdaT3xFYz%2BQLHe8p1MED1EmrSfs0ILLysq4iKjxFVIFpofuGvtKGn07EkFC8VhnJ4SnGhNFxbkoKLVIaft6Qno5k9qFK%2F0SqlR0zU2xuwtG783%2BWiLI7qFMKppfdlwEgKAE%2Bfy5gjfXvzTScbw8lv5Vt3jpYkNkvLXkFtkCKGJW1lpDiXk8VTuNIbWfj90K8U2SzjIL5J2udDEVsdG7cUXzK9F5JUr6NJanblDiH9wWg0QCjQn3vcHC1SWPrjLFmJPg6B%2FYF57fQxNM%2BO03NNLlmFwJJvr9gaSFCK3ItQ05rcrtrzYWvT5RUAuj9OghQX5%2BfCmL2agIB6KlTji5rXhRmy8BxLjtBPsgn5cj4Tnn98y2S3bsnYvWb%2F9MKXh0ZA9m6lIvV0MAahOMjNWgQtl5C6NrrdMNvoztkGOpYBPyD79NfW7xmjSvhp0o0FzrVRW5iPwMbYX6FStvEx8faRHWo7olfG%2Bw8Hoc%2Bo6DzzXJ3Y0kO10fjUAtu3dLJwP9%2FGPt3nODQHZyNMCcq%2F56OZMnppi688z9yFirPaSLtKiqe%2Bc5TXeukU77YXU8my4ini%2B3es3K2rQfFxqyAfvoFENkStyuOI7I1y2r2pPZoJyD8q1Y9T&X-Amz-Signature=241cefac53377c2941d56502758508d7904b3c6815816fa3c3630ad139ca8cba&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=8a9f5045df7f03b1&x-notion-source=api)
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

