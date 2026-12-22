# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SETRPWSX%2F20261222%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261222T163345Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGgaCXVzLXdlc3QtMiJIMEYCIQCr0FsksdPk0Ty1bD%2Fjgn1F0TGlvp6ZElsJmgAwyYLkDwIhAJTW0rq9gB1C4hCaueb7FD44PJIw8LIvk3m8zmPFZBy3Ko4ECDAQABoMNjM3NDIzMTgzODA1Igwa5udxOfyfPjnvJowq6wN%2BqFwJLRds%2F0juLvVfVeru3IsEK%2B64%2B6wcmegpi53pzAPD8DOsJcZRdWYADUspsumfo3pDcedRusiB3Tej1JjVwr2GHARC4c1BDArHC9R5qJZo9P3cXESEkonANmacI70%2BQJDYFEZidsHYD4GKqkjQSnFUIeU9cuhRIADgR0oUFgQqdwuHbfZ5rAh7ro%2Faf7Jixa6xDibQCZyJxmab92Yc1QH3cS7%2BmwEJxjtvBnAIdhueiobflxOi2KWRWM1NEU11RoorNLumwIxw7Vq8sMc7KkHl1MhNkbsPeAmyuVhSq8EHd4bZAAbfZxjDlGRI4cGpmVLtUQMCm23zMWrMZI%2FDBA7qyUDekhlQWEdG0TV5Un%2Ben%2FrxHtLvxZmttemXtcwcOVlTIoo9PiMlU%2BI6W43gRNdze1sZZ2TR2mz9%2B2IsVZMfLn9rU9bisOZSaY3ZaoIvyxV5NaL8lsu0gQcZsx11uSSXufr7j2nPJNI2Sc4fCRsEAP258XD4NxzvF2JU3F5fDhf%2FuIvsj%2BSlqpdXjp%2FUgv053b0Zi6uY%2B6ufuU6A7HwUuOufSiY0MHlntabxlIqeQyitPVy%2B41J3N709qCZPhPkuUHqJDct%2FsZENEpGsFa6Ohj1xGKKRu73pejFLkKU9%2BBc1ep%2BAbv03AzC7rKrZBjqVAaYPPiJMhc1zIl6yqnN8W6zKAljPPBW9iaTwXQvXu7kmbtgLRBEJ%2F6gwcUFIzRkB5KtuFjtuaJUGEVHA%2FxBVBhBBPXbGNfvozcoV7BgtQg97jKTHaCcyH8VkWV22ybNq0q2XQTVXmPplAKHW6NrmnaAhXJNh0AXgGE5FHM1TTwXLuyaxyxCFUS97HyP46d9Kl8QTYQj9&X-Amz-Signature=07f062f5ff2815dc72c955a57d648f2dfa8f0d748a05989bc9671553f3921400&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=dfa3ca232541283e&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SETRPWSX%2F20261222%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261222T163345Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGgaCXVzLXdlc3QtMiJIMEYCIQCr0FsksdPk0Ty1bD%2Fjgn1F0TGlvp6ZElsJmgAwyYLkDwIhAJTW0rq9gB1C4hCaueb7FD44PJIw8LIvk3m8zmPFZBy3Ko4ECDAQABoMNjM3NDIzMTgzODA1Igwa5udxOfyfPjnvJowq6wN%2BqFwJLRds%2F0juLvVfVeru3IsEK%2B64%2B6wcmegpi53pzAPD8DOsJcZRdWYADUspsumfo3pDcedRusiB3Tej1JjVwr2GHARC4c1BDArHC9R5qJZo9P3cXESEkonANmacI70%2BQJDYFEZidsHYD4GKqkjQSnFUIeU9cuhRIADgR0oUFgQqdwuHbfZ5rAh7ro%2Faf7Jixa6xDibQCZyJxmab92Yc1QH3cS7%2BmwEJxjtvBnAIdhueiobflxOi2KWRWM1NEU11RoorNLumwIxw7Vq8sMc7KkHl1MhNkbsPeAmyuVhSq8EHd4bZAAbfZxjDlGRI4cGpmVLtUQMCm23zMWrMZI%2FDBA7qyUDekhlQWEdG0TV5Un%2Ben%2FrxHtLvxZmttemXtcwcOVlTIoo9PiMlU%2BI6W43gRNdze1sZZ2TR2mz9%2B2IsVZMfLn9rU9bisOZSaY3ZaoIvyxV5NaL8lsu0gQcZsx11uSSXufr7j2nPJNI2Sc4fCRsEAP258XD4NxzvF2JU3F5fDhf%2FuIvsj%2BSlqpdXjp%2FUgv053b0Zi6uY%2B6ufuU6A7HwUuOufSiY0MHlntabxlIqeQyitPVy%2B41J3N709qCZPhPkuUHqJDct%2FsZENEpGsFa6Ohj1xGKKRu73pejFLkKU9%2BBc1ep%2BAbv03AzC7rKrZBjqVAaYPPiJMhc1zIl6yqnN8W6zKAljPPBW9iaTwXQvXu7kmbtgLRBEJ%2F6gwcUFIzRkB5KtuFjtuaJUGEVHA%2FxBVBhBBPXbGNfvozcoV7BgtQg97jKTHaCcyH8VkWV22ybNq0q2XQTVXmPplAKHW6NrmnaAhXJNh0AXgGE5FHM1TTwXLuyaxyxCFUS97HyP46d9Kl8QTYQj9&X-Amz-Signature=bc1ab12761ae2f28980a79c38a77421c9f8aeb7a7f3a4fa055d4ec6fd3689986&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9e0b033fcf080f5f&x-notion-source=api)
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

