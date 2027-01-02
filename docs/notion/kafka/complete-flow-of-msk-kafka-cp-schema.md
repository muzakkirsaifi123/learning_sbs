# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466U2PTBMZK%2F20270102%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270102T053209Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGMaCXVzLXdlc3QtMiJIMEYCIQCVG43tqayvFBpe1lLtkwFkd7t4RVgizD4ACvKKY%2B%2FeBgIhAMiUeM4SiVLp%2B1H3r8%2Bfsla0QSXjtQAnCOL0XwCJ8PKYKo4ECCsQABoMNjM3NDIzMTgzODA1IgzjRPcQE2uAKHPwwXEq6wPk1vXf3J9oIMFs%2BGaMiN4yZU3XaDD2QtrieoY90v%2B8Ikc9dqhxc32bT0053ieeyjqEdYQ0p4RwHfEuAJt%2FObUPmVu1iR%2FuyE2H1FSAlbny5LF2wswJh3B3NXgZA1xd0Y3CcIKbTnkgYuQxg3Qb6QFZ4uZTkq5MoWOecB3sWlcKAicCvkFn2PGo73PlZPkoYtoXR1g%2FYvDngFiQBPgyvBXaJjcRTpgGZxg7ig1x0MVpxWO3oaaVgo%2FMOU%2BbSYl39xcNxJj4pkaPumUG01RaoVVCpV5mhufz56nPGCACDEViei%2F6%2B7HGM%2B0fIjLNcGnFSxv6kOpQbmlz0fMHv6%2Bl1D7DHnmGrrzSjYaXQFy99jFk4OOB4%2F1WsGmSG3WZvTP%2FR2HwXC2RtA1ATbGFwIEJiLdntCo7SEMmTfV0uhsxPrVfsCOR7mCRLUsT%2FABS0kjLsviFqwrgO7Zu3F8WWvQOUwt9bRR0sSfC%2BBeC4f%2B87oM4nLa34B%2F3IGvRwyWBCUn0X%2BrwAahcfXlvtzAqDaJEsxTqy%2FdYMPbIMQrWmqlDSKCVZurfSAGbZsB%2BtIK3vrs6Q8ZAl%2F4Fq9%2BmHfDrZfiZSeo%2FKFZnNxQsW26fXFWe2sQV3dFWwdik4sxhQH99stclJw0Z6BlJCaRzmRnduTCbweHZBjqVARF59yGdIiFS9Wszkxo6OHGprPpt5E3DWBjktwmvDFg49cehR7qDW13wQ8JfyrUAp24IIVtxCGxlTG3%2Boypjw69NozCiAOspqk3QkEuQ7oa4Yi350ren732hFxCineNDDClkQv%2FC55CFr0HiDD84fLAe9XFXXQxM8anfn1HEdb43Ui0%2FJMGA6BOWgEHvLfugInUGi2Ug&X-Amz-Signature=a817385a03df46c6deaf43f65f4cd7e4e600f40542fcf71376a6abcc963afb50&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=cbc2e28e25a0c00b&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466U2PTBMZK%2F20270102%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270102T053209Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGMaCXVzLXdlc3QtMiJIMEYCIQCVG43tqayvFBpe1lLtkwFkd7t4RVgizD4ACvKKY%2B%2FeBgIhAMiUeM4SiVLp%2B1H3r8%2Bfsla0QSXjtQAnCOL0XwCJ8PKYKo4ECCsQABoMNjM3NDIzMTgzODA1IgzjRPcQE2uAKHPwwXEq6wPk1vXf3J9oIMFs%2BGaMiN4yZU3XaDD2QtrieoY90v%2B8Ikc9dqhxc32bT0053ieeyjqEdYQ0p4RwHfEuAJt%2FObUPmVu1iR%2FuyE2H1FSAlbny5LF2wswJh3B3NXgZA1xd0Y3CcIKbTnkgYuQxg3Qb6QFZ4uZTkq5MoWOecB3sWlcKAicCvkFn2PGo73PlZPkoYtoXR1g%2FYvDngFiQBPgyvBXaJjcRTpgGZxg7ig1x0MVpxWO3oaaVgo%2FMOU%2BbSYl39xcNxJj4pkaPumUG01RaoVVCpV5mhufz56nPGCACDEViei%2F6%2B7HGM%2B0fIjLNcGnFSxv6kOpQbmlz0fMHv6%2Bl1D7DHnmGrrzSjYaXQFy99jFk4OOB4%2F1WsGmSG3WZvTP%2FR2HwXC2RtA1ATbGFwIEJiLdntCo7SEMmTfV0uhsxPrVfsCOR7mCRLUsT%2FABS0kjLsviFqwrgO7Zu3F8WWvQOUwt9bRR0sSfC%2BBeC4f%2B87oM4nLa34B%2F3IGvRwyWBCUn0X%2BrwAahcfXlvtzAqDaJEsxTqy%2FdYMPbIMQrWmqlDSKCVZurfSAGbZsB%2BtIK3vrs6Q8ZAl%2F4Fq9%2BmHfDrZfiZSeo%2FKFZnNxQsW26fXFWe2sQV3dFWwdik4sxhQH99stclJw0Z6BlJCaRzmRnduTCbweHZBjqVARF59yGdIiFS9Wszkxo6OHGprPpt5E3DWBjktwmvDFg49cehR7qDW13wQ8JfyrUAp24IIVtxCGxlTG3%2Boypjw69NozCiAOspqk3QkEuQ7oa4Yi350ren732hFxCineNDDClkQv%2FC55CFr0HiDD84fLAe9XFXXQxM8anfn1HEdb43Ui0%2FJMGA6BOWgEHvLfugInUGi2Ug&X-Amz-Signature=abbd44ea8e6783770bb84fa4a1bd75fcdb6e15aebfd7e88d2e5f71d6166557c3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=acc011e4d33465be&x-notion-source=api)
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

