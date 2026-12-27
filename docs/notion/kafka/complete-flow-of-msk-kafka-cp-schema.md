# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZTW4UC6J%2F20261227%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261227T125402Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENr%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIGKQUvX0SXkKT%2B8lmV19NQgwvrH8yJ5aOy2jEd%2FTtrEHAiB%2BZqLwOvYXVj76BS%2FGk381gJ5Lb1yOa%2FR9H2O8792QiSqXBAij%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMMrYPGu%2Be7xJoFI6EKusD4zxusr7ocrGrvM8Z0Ondo5VD3spLeNkIOv2LR8bs1oM1lxCwzsWm%2FJ2EACTFeGlh%2BJltCObJCgf4ETkF7CyPIajnCixmMqt1U%2BLFpzmUgHCpp6xTThQWhpqHUhEte0r3uZLGrBETOn7dx7vRCK%2Fq3%2Bl1MglIX2CFPK0pwyStTkiK0%2FCdFSZRJOz1Et7BHlHofGyJS63yu36ZgNN1nb2VY4E9DnKE%2BjHLPaoB6uagh1anZBsAMVjTOBqA5yJxuEPIr0eUQi7Op7pG0nSXtI9CH3rGN%2B5vwdNgqXDeEW%2Bx550rNCWw1dXZs6odMk4XqHSYdQHhAfzYh8fg9KtJNGzDdoMK5H29Wun6pcm3M2rr%2BubzAzmekjDFJRbsQ0jIduyIhNFFOEml2N4s23K1fGcDIKgP9ezrIfnD%2FBh32FXPEb5UWkExJyBQEvFFDvPuNwTDTy7IJRYTlnzFoTdS%2Fe%2B7w1fV%2FYuBZXdQ7I41xjnt7GPW2A0RjeBbSMcADaFQvWZBULI8K4PHOkhPHeKt2df8xSV7p2QXFX78yFupF1mSrgvzlE9rlQx3Nc0w3Qj1LqxvhCeUtfdx0r0v1K2e%2BTks3goVmyZ4cySGbKx6%2FG0CuieYpGy3Mp6FGbJs3rK6LBqXG9%2BDeHQ6vqff8b0wibPD2QY6lwEUZu6EeqXQcXwzkeF6sz%2B25r2rmo6SQo8IxLR1xpbFY0NIvcLIS8wbUoU0%2F8WwDdb9WhvnljhySxkxa%2BS2luXWPdfINFFTgtiYd9PCnxH6b8FDfOhf%2FdHSl60VUIaTu5SffQewUWhp0za7ZUlkGzcjBiqrOKugR5VvU6mUcn289HHNAocDe1dKirbWpwX1maOTTFIqK4xy&X-Amz-Signature=6f9f4bf03fcf41d24a058308420e722c489b860c2aa9c35434ed22c06cee0f30&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9b214e5023e50164&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZTW4UC6J%2F20261227%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261227T125402Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENr%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIGKQUvX0SXkKT%2B8lmV19NQgwvrH8yJ5aOy2jEd%2FTtrEHAiB%2BZqLwOvYXVj76BS%2FGk381gJ5Lb1yOa%2FR9H2O8792QiSqXBAij%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMMrYPGu%2Be7xJoFI6EKusD4zxusr7ocrGrvM8Z0Ondo5VD3spLeNkIOv2LR8bs1oM1lxCwzsWm%2FJ2EACTFeGlh%2BJltCObJCgf4ETkF7CyPIajnCixmMqt1U%2BLFpzmUgHCpp6xTThQWhpqHUhEte0r3uZLGrBETOn7dx7vRCK%2Fq3%2Bl1MglIX2CFPK0pwyStTkiK0%2FCdFSZRJOz1Et7BHlHofGyJS63yu36ZgNN1nb2VY4E9DnKE%2BjHLPaoB6uagh1anZBsAMVjTOBqA5yJxuEPIr0eUQi7Op7pG0nSXtI9CH3rGN%2B5vwdNgqXDeEW%2Bx550rNCWw1dXZs6odMk4XqHSYdQHhAfzYh8fg9KtJNGzDdoMK5H29Wun6pcm3M2rr%2BubzAzmekjDFJRbsQ0jIduyIhNFFOEml2N4s23K1fGcDIKgP9ezrIfnD%2FBh32FXPEb5UWkExJyBQEvFFDvPuNwTDTy7IJRYTlnzFoTdS%2Fe%2B7w1fV%2FYuBZXdQ7I41xjnt7GPW2A0RjeBbSMcADaFQvWZBULI8K4PHOkhPHeKt2df8xSV7p2QXFX78yFupF1mSrgvzlE9rlQx3Nc0w3Qj1LqxvhCeUtfdx0r0v1K2e%2BTks3goVmyZ4cySGbKx6%2FG0CuieYpGy3Mp6FGbJs3rK6LBqXG9%2BDeHQ6vqff8b0wibPD2QY6lwEUZu6EeqXQcXwzkeF6sz%2B25r2rmo6SQo8IxLR1xpbFY0NIvcLIS8wbUoU0%2F8WwDdb9WhvnljhySxkxa%2BS2luXWPdfINFFTgtiYd9PCnxH6b8FDfOhf%2FdHSl60VUIaTu5SffQewUWhp0za7ZUlkGzcjBiqrOKugR5VvU6mUcn289HHNAocDe1dKirbWpwX1maOTTFIqK4xy&X-Amz-Signature=a48f6e1077820e66e687d59db78e1c0fd8860078264fbfb04bbeb26ec6efed3b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=597eea58b040fa21&x-notion-source=api)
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

