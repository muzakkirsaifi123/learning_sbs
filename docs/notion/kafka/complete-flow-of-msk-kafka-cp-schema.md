# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4662OSEMFL6%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T211849Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDwaCXVzLXdlc3QtMiJIMEYCIQCPeb2CbjBcQL1TaVSfejJPC%2B3JcIFs5BHcKcxtJ6Nt9AIhAOrpwayCS%2Bv7gXSM7RoRmCcOO18tInCGDnnldW%2FTh5dwKo4ECAQQABoMNjM3NDIzMTgzODA1IgxDG9XJoXjLoEiYwqQq6wPQkIG4b2KbHCniJJfPgeQjuFSIl9oTGm0XZgLSrh6c%2BTUDib2NmxADYetTq2DDddUgLyfJveM8YGSYt4iyt%2F8hwc9onheRgiAE4bp16yAjUnMdK8P1%2BXawClMd5u5jkepkL%2BYMIKkBqKBVVbxdzyJXGe%2FF%2FYBjVsjc2YPRc560QkW3xWfiVaft9CsNYefZiSDWBMY65st7rtWy%2BH6Lr9Vd69SjJ3yj2Rs8m3gCJwu8h5BmoN6N4b56Ui7gIcT31WqlVxRBlePZEQhazhdZn2Ivokz%2BmYsR8LL6oXx0bIouveLaKa8RniOWyRvhMSF0%2BmbGBFFE%2BY4MVson2W2S7ltSoZbYDfKKLhrsVeg7CRpVMSbFLJeKKYPnqUIG7j%2BEuDG6BovwqF21aB0QhlxjgnvzZLl%2BZ7pMpV%2FF0Gan7Dq5n0%2FW%2FvJiyRPcxLeo%2BONeGqgGI9CB6484r%2FYkHOT9VtPZDYSwD%2BOHMLZBObLaScUG65C2%2BT1JVXXYokE%2FbAw41pwGBbnDj%2Bjf6lEQYibDZ8OkpV%2FiNaumwUwgH3kcJ7rX77Kh%2BNYG9eyZmGOMD6R3WoafV4S5vhfJq0iXw5iwYUeqFe0o%2BxD0PWM2vALUz8JsYJk%2BQldk1SivLJ%2FddTsdzzceOPBjdrd0eZ1wizCK1aDZBjqVASoG4T8dEJ1PhTbVSnKvbAbO4%2BF%2Fu6Dc273lVHqVSZKm4OHeqlMuGJLx1woyAi7ZcFekPXwAmpe2I5o0%2BBHRPI42qNBr9uo1G8YxeuqiPfo2PduwwJORV8ZXAslgR8Lz8KXqZTxmYI9m0%2FR9eY6e6W5cJJUR4iNVHGjfbrcI1FS8cIvgnOXPrqb%2BwMNO3DzzhGqiwL09&X-Amz-Signature=f8d65a30d6e75d28312d872c1c669cd8719107a0674dec01efef2c08270d40cc&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=a49f1faf863fea2b&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4662OSEMFL6%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T211849Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDwaCXVzLXdlc3QtMiJIMEYCIQCPeb2CbjBcQL1TaVSfejJPC%2B3JcIFs5BHcKcxtJ6Nt9AIhAOrpwayCS%2Bv7gXSM7RoRmCcOO18tInCGDnnldW%2FTh5dwKo4ECAQQABoMNjM3NDIzMTgzODA1IgxDG9XJoXjLoEiYwqQq6wPQkIG4b2KbHCniJJfPgeQjuFSIl9oTGm0XZgLSrh6c%2BTUDib2NmxADYetTq2DDddUgLyfJveM8YGSYt4iyt%2F8hwc9onheRgiAE4bp16yAjUnMdK8P1%2BXawClMd5u5jkepkL%2BYMIKkBqKBVVbxdzyJXGe%2FF%2FYBjVsjc2YPRc560QkW3xWfiVaft9CsNYefZiSDWBMY65st7rtWy%2BH6Lr9Vd69SjJ3yj2Rs8m3gCJwu8h5BmoN6N4b56Ui7gIcT31WqlVxRBlePZEQhazhdZn2Ivokz%2BmYsR8LL6oXx0bIouveLaKa8RniOWyRvhMSF0%2BmbGBFFE%2BY4MVson2W2S7ltSoZbYDfKKLhrsVeg7CRpVMSbFLJeKKYPnqUIG7j%2BEuDG6BovwqF21aB0QhlxjgnvzZLl%2BZ7pMpV%2FF0Gan7Dq5n0%2FW%2FvJiyRPcxLeo%2BONeGqgGI9CB6484r%2FYkHOT9VtPZDYSwD%2BOHMLZBObLaScUG65C2%2BT1JVXXYokE%2FbAw41pwGBbnDj%2Bjf6lEQYibDZ8OkpV%2FiNaumwUwgH3kcJ7rX77Kh%2BNYG9eyZmGOMD6R3WoafV4S5vhfJq0iXw5iwYUeqFe0o%2BxD0PWM2vALUz8JsYJk%2BQldk1SivLJ%2FddTsdzzceOPBjdrd0eZ1wizCK1aDZBjqVASoG4T8dEJ1PhTbVSnKvbAbO4%2BF%2Fu6Dc273lVHqVSZKm4OHeqlMuGJLx1woyAi7ZcFekPXwAmpe2I5o0%2BBHRPI42qNBr9uo1G8YxeuqiPfo2PduwwJORV8ZXAslgR8Lz8KXqZTxmYI9m0%2FR9eY6e6W5cJJUR4iNVHGjfbrcI1FS8cIvgnOXPrqb%2BwMNO3DzzhGqiwL09&X-Amz-Signature=f0a8f4a925f88a6baf2b9c22e222737e0e1308e67767efaebf20b9c14c86e8e8&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=0c01bddda0313c17&x-notion-source=api)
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

