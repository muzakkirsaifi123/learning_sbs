# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SDSWEQRN%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T213412Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEM3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIG9L92ziYCaB12F0XQLvEDxP0XSygWO82m%2B0OJiqaudiAiBBlZM19wZnifSgDbqQyR0hPAaATCT%2FbOf3T1FUxTrWjiqXBAiV%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIM1GpMNRbH%2BjAFv78aKusDsjC27EMfwurIWl2NIWLrFiuhYfB7etoE1MWGDVXJ3vOrls9WVdh5oXNwvW5sZGvduQ96CIczqLRS3yXOl2b3%2FfOTYS2RNuo4TipMjA%2BbNIQDF3DF9GBBkxeHNuxI5WeNAnS%2F3X16YfjZ0Mf1kdmUo%2B6%2FAiZ3pP6ubKfWM5j8jUCEsU6DXQ%2Bp5089jxZ4z4s5w2bJDvPfngzJYsLqxRTeVeamxh%2FJNqTlJ81ipoMYRuseqIppRsMEhS%2BM5O2U6frBBsZpYQtMnmBGd18OEtArDt4Uz9KKA%2FdLkn%2Ba9yiX4fhccGnGLgzDJhO8K4f1eXlBY4YUzPH3QfxCDd%2FVuztCciaxpiD3V3lzdmWxzsVjuRGamcy5ugtxXjLRa3lip4HbFlFOo502hGx1zs25bmjeum9oYp7%2BT56U5nyfMt2h8kvqzmhvSECJ7co4zA4Ci%2Fb4%2FbXNkaoUXkWaAkK1xUyZMya6OVtVwBlzUUySMph080JtyyY9Su7Isqgng1QxJ4AXyTM%2Fudh9beidkxdP%2BpQN7hCU1a2FPr%2Bz7z95l%2Bqw3FlZc5YSyTWc6E4bce4bVsbzXz%2FtrVXPVYo%2Bx3163%2BLlUZR%2BfX591tffbDc7Y8AE4bKYC08NM7g9QFpRFTkOy6NmbIx7oDfLz%2BbQUmkwpsrA2QY6lwH6yVOiTXP%2B08U3GPNqNTQns9McjWdeuBAZackXdAGNrrl%2BMHIwgep2J%2FBZHdAoRXL4KoPXpJvm0Kzg%2Br18Q50WPq6nHo2svKoXy22Uum4hoTdfwHtpQpFFIbWSWOJ%2B7tiMcdT9d%2FZCatatgKK5nSj6zBC4F44BQMjcSS9KH236j8K5Be8%2FXx3wVQnUk8ZDaZ4bHM8zqsGL&X-Amz-Signature=74392ffb76f4d73fe09f4ae37cc040507448ac3285a1e5667c7cfec4cfd0ab26&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=479928aed6d9be1c&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SDSWEQRN%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T213412Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEM3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIG9L92ziYCaB12F0XQLvEDxP0XSygWO82m%2B0OJiqaudiAiBBlZM19wZnifSgDbqQyR0hPAaATCT%2FbOf3T1FUxTrWjiqXBAiV%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIM1GpMNRbH%2BjAFv78aKusDsjC27EMfwurIWl2NIWLrFiuhYfB7etoE1MWGDVXJ3vOrls9WVdh5oXNwvW5sZGvduQ96CIczqLRS3yXOl2b3%2FfOTYS2RNuo4TipMjA%2BbNIQDF3DF9GBBkxeHNuxI5WeNAnS%2F3X16YfjZ0Mf1kdmUo%2B6%2FAiZ3pP6ubKfWM5j8jUCEsU6DXQ%2Bp5089jxZ4z4s5w2bJDvPfngzJYsLqxRTeVeamxh%2FJNqTlJ81ipoMYRuseqIppRsMEhS%2BM5O2U6frBBsZpYQtMnmBGd18OEtArDt4Uz9KKA%2FdLkn%2Ba9yiX4fhccGnGLgzDJhO8K4f1eXlBY4YUzPH3QfxCDd%2FVuztCciaxpiD3V3lzdmWxzsVjuRGamcy5ugtxXjLRa3lip4HbFlFOo502hGx1zs25bmjeum9oYp7%2BT56U5nyfMt2h8kvqzmhvSECJ7co4zA4Ci%2Fb4%2FbXNkaoUXkWaAkK1xUyZMya6OVtVwBlzUUySMph080JtyyY9Su7Isqgng1QxJ4AXyTM%2Fudh9beidkxdP%2BpQN7hCU1a2FPr%2Bz7z95l%2Bqw3FlZc5YSyTWc6E4bce4bVsbzXz%2FtrVXPVYo%2Bx3163%2BLlUZR%2BfX591tffbDc7Y8AE4bKYC08NM7g9QFpRFTkOy6NmbIx7oDfLz%2BbQUmkwpsrA2QY6lwH6yVOiTXP%2B08U3GPNqNTQns9McjWdeuBAZackXdAGNrrl%2BMHIwgep2J%2FBZHdAoRXL4KoPXpJvm0Kzg%2Br18Q50WPq6nHo2svKoXy22Uum4hoTdfwHtpQpFFIbWSWOJ%2B7tiMcdT9d%2FZCatatgKK5nSj6zBC4F44BQMjcSS9KH236j8K5Be8%2FXx3wVQnUk8ZDaZ4bHM8zqsGL&X-Amz-Signature=8223daa5adc420e0aa945b2a646aa4f4cca66a95a5e9a31acf7723f478d2ca88&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=4851276b6093dcde&x-notion-source=api)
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

