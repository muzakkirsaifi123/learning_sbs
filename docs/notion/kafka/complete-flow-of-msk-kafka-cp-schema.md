# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666UAFX7IQ%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T115106Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDAaCXVzLXdlc3QtMiJIMEYCIQCSSv8wQWJnKmhP%2B%2F1K0FZyFFtaAPTIjxxpLge%2BkAabEQIhAJB7dbqwnz8QigNYNOO4%2B4hP7OMq7%2F3r9tDvPWySuPwpKpcECPj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1Igy9oFkB2%2BI8yxTY8P4q6wMqbEIcIzpVN5ry19z8Ic8RH4Rboei9oePG8W0I3Pi%2B7VbJ1jcXPVLF%2Bs9JKRlkx1p0W95HkkB7kRZcdwpFenyMYcY6a8qwqN0SpLeKbgRQDifV%2FTdTpIidEsYtDkPX%2BCjO6HDmj%2F9QSuh7WvPk83eybSucrOAQyso5KcnjPOgbgCUfeZi0FdFxVAh9DoBQpZJqeXG%2BXvgw1LDsKUMhRNu6c64PmhG2UaH9kdGmcytSnxHM6N53z0OPwkz6TdqqfzCQuj7yQ4nEwpcEXvbjUCwXgLBbU%2FKGk8psMGEIncQUFIZcBDyQwbDpX4pVGPX8QzixgfS0QO91hjXylGOhgXniNyImoHBwJoYV8859QgeXX2MxUuz3LEcFGvfqhV5m%2FyoXLrH08mdo4IyRWyaVG%2BWRoMcan1EsFVkpi8pj4ejW6Wnz4nbBseV714de5cEcSWcasAVtI8IF5MuvGLI3%2FlN67j53YzmJF3OAW9jGACihJ0iL0laRPAyk%2FxffzEGazKEIWnP0YD2z6h5eVOhTipjxMEjQFbFX6s8E8ZZDIFCpdS94hHMokmGuBJdZo4WAU5ufTzR7lNhrNkKkYMl1ZLjtSS%2BsfmTre4G4GhcSU7E68VFcjpB1lqK7lclD2Ip5fPONfx6eZxbvUnNARjDDjJ7ZBjqVAbvViQQdl78o29DJmazxRGs%2FP3sQL3We6BYW8A2q77scHMM6BfFvNlHLIqn3EEklpbp8l21yzu0fjUPU281YI0EoxU07iqqBmmIM67aUDroAWNvMUWHeiOGdKdMNYWxUMwO9YIyL2qEFtACcb20tam1KGU4Mc%2BMshEwDm9AEewpFRxuvDwd4mOuAk1W1Qdk2m%2BaYKjJ2&X-Amz-Signature=7a9d7f4aa18243666b6a4aa60038d4ec2d1bf656963041140883281d3f144c79&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9d7a3e0fc05ad75d&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666UAFX7IQ%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T115106Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDAaCXVzLXdlc3QtMiJIMEYCIQCSSv8wQWJnKmhP%2B%2F1K0FZyFFtaAPTIjxxpLge%2BkAabEQIhAJB7dbqwnz8QigNYNOO4%2B4hP7OMq7%2F3r9tDvPWySuPwpKpcECPj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1Igy9oFkB2%2BI8yxTY8P4q6wMqbEIcIzpVN5ry19z8Ic8RH4Rboei9oePG8W0I3Pi%2B7VbJ1jcXPVLF%2Bs9JKRlkx1p0W95HkkB7kRZcdwpFenyMYcY6a8qwqN0SpLeKbgRQDifV%2FTdTpIidEsYtDkPX%2BCjO6HDmj%2F9QSuh7WvPk83eybSucrOAQyso5KcnjPOgbgCUfeZi0FdFxVAh9DoBQpZJqeXG%2BXvgw1LDsKUMhRNu6c64PmhG2UaH9kdGmcytSnxHM6N53z0OPwkz6TdqqfzCQuj7yQ4nEwpcEXvbjUCwXgLBbU%2FKGk8psMGEIncQUFIZcBDyQwbDpX4pVGPX8QzixgfS0QO91hjXylGOhgXniNyImoHBwJoYV8859QgeXX2MxUuz3LEcFGvfqhV5m%2FyoXLrH08mdo4IyRWyaVG%2BWRoMcan1EsFVkpi8pj4ejW6Wnz4nbBseV714de5cEcSWcasAVtI8IF5MuvGLI3%2FlN67j53YzmJF3OAW9jGACihJ0iL0laRPAyk%2FxffzEGazKEIWnP0YD2z6h5eVOhTipjxMEjQFbFX6s8E8ZZDIFCpdS94hHMokmGuBJdZo4WAU5ufTzR7lNhrNkKkYMl1ZLjtSS%2BsfmTre4G4GhcSU7E68VFcjpB1lqK7lclD2Ip5fPONfx6eZxbvUnNARjDDjJ7ZBjqVAbvViQQdl78o29DJmazxRGs%2FP3sQL3We6BYW8A2q77scHMM6BfFvNlHLIqn3EEklpbp8l21yzu0fjUPU281YI0EoxU07iqqBmmIM67aUDroAWNvMUWHeiOGdKdMNYWxUMwO9YIyL2qEFtACcb20tam1KGU4Mc%2BMshEwDm9AEewpFRxuvDwd4mOuAk1W1Qdk2m%2BaYKjJ2&X-Amz-Signature=68e1e38744e5febbd92969f89930e0bf309d93ab19e27c771e58e392ab3055eb&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=983389e9820589a0&x-notion-source=api)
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

