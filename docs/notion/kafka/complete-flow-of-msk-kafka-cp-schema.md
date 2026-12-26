# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664INYBBCK%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T005948Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIDv5J0QSswoJ8t5XOAnuayc%2BVN1SKmUF9hIUiuMV5Xq7AiEAsLksrZyve%2F6hj4%2FUG3y0o7pHyAvRlXHmpUyoy%2BbbzdMqlwQIgP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDI11DGpFuTwiODdzCCrrA4SHYmXyhmWpdMbQTVxRrgOqoTAbolglbvXc6sHYP7PDVA2MvsQL867jiAJzXqHnx95wQj5Tu3fIO4F5KOKGU93qWy3kImj55BEEeLp6lYyCfobpnBUPeInBKHGfeN4ca7mEN%2BA%2B3qxk2%2BLSsAgoL5lXZ6PR%2BEhmzIBfBMtgRBSUyvIWLFB1Q4rPBQ3L9%2Bj7zGTKTkX04hpmuWRRUSWYTIaz3y0twr4AY1VZ13IrbfzmZ%2Bw7TOhYk4TZgmPB3DufVEdfEqfkq%2BzIg17FCUXl2mYw7kN4vT16ULvbwjdtzJwI00uLej%2B5O6DlTKDcSpI7tmPM8y5yy20VgRTopTwwTZankvBRGHwZvC1LO9prbxOD2FBeR8Gh2rU6FHksPlHcqkIVwZ%2BVOSDSMYbVvrnNzLXMPmuUGkxe0k17A6nzKlwkxeq2knPk4GiGenvrHLMK5jD1cyQrW7LDPb0MgJHzmWzBDhhoEQmeMNcV3moq2r8YN4CPUGmIyRcPIEhZKhK12a6KwZO8Jh%2FwkaHYEWsMM2VRksTw7fragXq7NLyGCujWC7h7sDsOtzE36lvNtGSspvXYXwxlruxuNNc9PiFzNQgo%2FEGibOiNcnXT7a%2ByyEwjcRrHOKuspK3yuB1q0ZUDO8GAfolzZb6TJOqvMKTeu9kGOpYBDChjjj2vG4%2Fe1i8ZzUkSTSTQcm3abYX9yzqdwlR4%2F30l1lYW5lDL9K%2F6YzWsSyB2h83GDEFjF%2FfXnElZWpdaox91kQbcxIHUHhcw43JqqoLQcncY2jTys9QoHttTsc8rvyQ%2FWoF%2BP2FyGuo2IVO%2BfXLO4xkXxzvblcEfgwFyTsH8VgyJQ%2FDWKQCTTqI7EnY5PfwkpAAI&X-Amz-Signature=d4867c2979893da6fe5cba8ce865d7bb58cc7c318987383ce07f39f001187748&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=c6fab8a972828672&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664INYBBCK%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T005948Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIDv5J0QSswoJ8t5XOAnuayc%2BVN1SKmUF9hIUiuMV5Xq7AiEAsLksrZyve%2F6hj4%2FUG3y0o7pHyAvRlXHmpUyoy%2BbbzdMqlwQIgP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDI11DGpFuTwiODdzCCrrA4SHYmXyhmWpdMbQTVxRrgOqoTAbolglbvXc6sHYP7PDVA2MvsQL867jiAJzXqHnx95wQj5Tu3fIO4F5KOKGU93qWy3kImj55BEEeLp6lYyCfobpnBUPeInBKHGfeN4ca7mEN%2BA%2B3qxk2%2BLSsAgoL5lXZ6PR%2BEhmzIBfBMtgRBSUyvIWLFB1Q4rPBQ3L9%2Bj7zGTKTkX04hpmuWRRUSWYTIaz3y0twr4AY1VZ13IrbfzmZ%2Bw7TOhYk4TZgmPB3DufVEdfEqfkq%2BzIg17FCUXl2mYw7kN4vT16ULvbwjdtzJwI00uLej%2B5O6DlTKDcSpI7tmPM8y5yy20VgRTopTwwTZankvBRGHwZvC1LO9prbxOD2FBeR8Gh2rU6FHksPlHcqkIVwZ%2BVOSDSMYbVvrnNzLXMPmuUGkxe0k17A6nzKlwkxeq2knPk4GiGenvrHLMK5jD1cyQrW7LDPb0MgJHzmWzBDhhoEQmeMNcV3moq2r8YN4CPUGmIyRcPIEhZKhK12a6KwZO8Jh%2FwkaHYEWsMM2VRksTw7fragXq7NLyGCujWC7h7sDsOtzE36lvNtGSspvXYXwxlruxuNNc9PiFzNQgo%2FEGibOiNcnXT7a%2ByyEwjcRrHOKuspK3yuB1q0ZUDO8GAfolzZb6TJOqvMKTeu9kGOpYBDChjjj2vG4%2Fe1i8ZzUkSTSTQcm3abYX9yzqdwlR4%2F30l1lYW5lDL9K%2F6YzWsSyB2h83GDEFjF%2FfXnElZWpdaox91kQbcxIHUHhcw43JqqoLQcncY2jTys9QoHttTsc8rvyQ%2FWoF%2BP2FyGuo2IVO%2BfXLO4xkXxzvblcEfgwFyTsH8VgyJQ%2FDWKQCTTqI7EnY5PfwkpAAI&X-Amz-Signature=4cd3ace89ce3af72e2bcfc1645ddcb96f7215c06676bababa26ac1971b414864&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=ccead96309cf0e58&x-notion-source=api)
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

