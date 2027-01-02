# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663VQT5B2I%2F20270102%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270102T131829Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGkaCXVzLXdlc3QtMiJHMEUCIQDKcT23yaxxGoyiaeL0xm6DCfAdoOGml8rLfnA3NKRT8gIgHWYArkH0bA1nGI2gT8WDKhjQjmc2Ev8RiAhPxxzn7EgqjgQIMRAAGgw2Mzc0MjMxODM4MDUiDJnygL9aD%2BTcjFDPJSrrA4EZDBsa8cM9jUe1%2Btdgi8%2FJb6L7945GCJ777cTttYnRHr%2FP2Oh%2BTFDEhX1oUKUYCQKOA3h8JlTlmHo6jzHNcxPfuNIfdvj3sI%2BoBnZ%2BRW01h9Z0w3VAfWYhh6p9nKa5%2B5DqlzrkXLl%2Bn5W7SabAHbdzleHwBPKzeR9vtJwXgx%2B0shJ0U2gEv2n5C7xF%2BW%2B4AzpdtuNOx0uCSsk3rv0ddv%2F%2BDoryxy37kRIyZQ%2BFdXYeV46e5D9cQFl6nmR9bGfXH%2BV4LPS0rzF2EIZthcGRzABQtiWRMQ5i5zhdSmV%2B2Uc%2FGqs4EfS1vEOxtNAcZxhd0bSdaKGbVL%2FJcPfSFZhd1wMISwX4%2BSqAR0EDpgDkTD7d0iEW6EyOGguD%2Fr4Vji7dewpa3aNlOHIavCAp%2FvGtdQCNdiRrbzPoTj1fIvGbjUdFyypJou6ffCGlV94x2QjP0uP8fhra9XO%2BFsl4eSDvob7ie%2FqLHSzajif2OEKJOuTzg2AWgxqH4aneUdnHcGdudhkXU5Fy4IC6XfdlCj5THGYEOiC8ipn256jAy9ag6eEK6Fea8iuEolj1jt2PUAy9p26chfIdGSM6e0ubhUq4065SZPxMl6BkS49KtmVLIuJnoEcXLOWo3kOmVEdvfCzFFFvh%2F27ILWGM1c9XMOvv4tkGOpYB18O%2FMGl2fW2JpcaDtm6HK2ytA3MWpt%2BR%2F%2FodpPCpvEViOo%2FoErNBaNmRw3dUj6K4vSRks%2BFWlMhpUP%2F2vfHOirdRj%2FZywVvlYhB1JPrneW%2Bb2QEy%2BkFOkiXj0ebZDc8tyFfDaCZ%2BizDDEECKSsO%2BoffsBkD9Xd5vEni7waKIF%2BhPH08Uw36xRcljmhMDj0y2d%2FO8k1BD&X-Amz-Signature=a6e7e2545f0833efd8d88fd009c89e55044a02a8bdbfd4e70117d096d1120bfa&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=88580bc8ffbb4246&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663VQT5B2I%2F20270102%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270102T131829Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGkaCXVzLXdlc3QtMiJHMEUCIQDKcT23yaxxGoyiaeL0xm6DCfAdoOGml8rLfnA3NKRT8gIgHWYArkH0bA1nGI2gT8WDKhjQjmc2Ev8RiAhPxxzn7EgqjgQIMRAAGgw2Mzc0MjMxODM4MDUiDJnygL9aD%2BTcjFDPJSrrA4EZDBsa8cM9jUe1%2Btdgi8%2FJb6L7945GCJ777cTttYnRHr%2FP2Oh%2BTFDEhX1oUKUYCQKOA3h8JlTlmHo6jzHNcxPfuNIfdvj3sI%2BoBnZ%2BRW01h9Z0w3VAfWYhh6p9nKa5%2B5DqlzrkXLl%2Bn5W7SabAHbdzleHwBPKzeR9vtJwXgx%2B0shJ0U2gEv2n5C7xF%2BW%2B4AzpdtuNOx0uCSsk3rv0ddv%2F%2BDoryxy37kRIyZQ%2BFdXYeV46e5D9cQFl6nmR9bGfXH%2BV4LPS0rzF2EIZthcGRzABQtiWRMQ5i5zhdSmV%2B2Uc%2FGqs4EfS1vEOxtNAcZxhd0bSdaKGbVL%2FJcPfSFZhd1wMISwX4%2BSqAR0EDpgDkTD7d0iEW6EyOGguD%2Fr4Vji7dewpa3aNlOHIavCAp%2FvGtdQCNdiRrbzPoTj1fIvGbjUdFyypJou6ffCGlV94x2QjP0uP8fhra9XO%2BFsl4eSDvob7ie%2FqLHSzajif2OEKJOuTzg2AWgxqH4aneUdnHcGdudhkXU5Fy4IC6XfdlCj5THGYEOiC8ipn256jAy9ag6eEK6Fea8iuEolj1jt2PUAy9p26chfIdGSM6e0ubhUq4065SZPxMl6BkS49KtmVLIuJnoEcXLOWo3kOmVEdvfCzFFFvh%2F27ILWGM1c9XMOvv4tkGOpYB18O%2FMGl2fW2JpcaDtm6HK2ytA3MWpt%2BR%2F%2FodpPCpvEViOo%2FoErNBaNmRw3dUj6K4vSRks%2BFWlMhpUP%2F2vfHOirdRj%2FZywVvlYhB1JPrneW%2Bb2QEy%2BkFOkiXj0ebZDc8tyFfDaCZ%2BizDDEECKSsO%2BoffsBkD9Xd5vEni7waKIF%2BhPH08Uw36xRcljmhMDj0y2d%2FO8k1BD&X-Amz-Signature=a60d27ed7731738388f9f971ad9f8a3ab1898794a25db0a1f2c216df1b94a869&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=709d935625330a50&x-notion-source=api)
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

