# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466Q3TJW6JS%2F20261229%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261229T231727Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBMaCXVzLXdlc3QtMiJHMEUCIQDAbUdQon3uPLHFsmMSLiGyYDgf5GaqfY9N9wpZJ%2BBn2AIgW6xCmuuqd9%2FLx7FS5imN3M8NJ0b%2B%2Byd5EoMy%2Bu8RP%2FQqlwQI2%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDF8HY7oEg0tnwXKXmirrA0FNZj52knMAIPVK4A1xxibie1CTxCSywg3jiTpT8Cykm0Ik1iIOtq4OxafD9T%2B2pps44reKjHgYDfvsvfVXxK7kYb%2FNTcaXRyBYxVpaJQom%2Fc4%2B9uLgyeVLe3Jm7E4YF%2FRohueKW3gVOq7fFiwKva6L8q9gl%2FChwLvOIg1448W%2Fq63JXAabiu%2BBwISJNYqchVpXke92myQnYoCeag45vUv1ZcBiwZ%2B8vRKm3V4Y7xpNj8sl10EvYxzZ3XQToIZB4s3BWtY%2BDtC0ioHdsAfD6uZZgF1BZxAyO10I3aBG784rkpTQRnsjWayH%2F6SdYnw4ZbTaAj%2F9ppjyK6%2F%2FWdq8MhxGJCbBAxzngrldQf6wnkUSju5rR4q1wIKzUgB0dwaqWBJ2BcH76TcxH6K%2BriQiyDzWeArxlqemifg%2FLOE9yiS3uEhw6QR%2ByIsXavwpE5kYAYMKALADkPg1581Xkd4Z0novjwgNkPNg8dr3TFCAzHLQBe27QSRo9cvFKN3yVOJQzprd7cs1SntN5THYl89lUukEcrr0BV%2BF%2FjHmOidEijVZxHNkL8Vyk8vcM%2Bv3Z03qjAW8AwRZgrtVfPIzNgAaP1DL5lh5KYLu4CddYTT4QhBUun8rHjmniFsKTghlckvdj9WIkGh3YeHRz7ZbMLP0z9kGOpYBMVEU35AU2KP7Jwo%2FjSDdrrlHPx77p%2FCPgSvobMR9nuJBL0Qm1UXrewkUxSl%2FcLfWMYngyXz7spxBM7hBKDfHMZOcPbtVnWgobY0o03%2FzxWTR9ULoRmAr3Pohi6IHwiM%2B61ZPK%2F9QanAnU2JfEbUbEvm%2BtHjRGuLjj8kpI6K6SEi6wF5969TvnujQqlhyNwCj%2FCVCc0DZ&X-Amz-Signature=d3e3ae48a20d85bde427374b6076091717b515f1763d67d7dab1237094f2213c&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=1a302a1e16ea003e&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466Q3TJW6JS%2F20261229%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261229T231727Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBMaCXVzLXdlc3QtMiJHMEUCIQDAbUdQon3uPLHFsmMSLiGyYDgf5GaqfY9N9wpZJ%2BBn2AIgW6xCmuuqd9%2FLx7FS5imN3M8NJ0b%2B%2Byd5EoMy%2Bu8RP%2FQqlwQI2%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDF8HY7oEg0tnwXKXmirrA0FNZj52knMAIPVK4A1xxibie1CTxCSywg3jiTpT8Cykm0Ik1iIOtq4OxafD9T%2B2pps44reKjHgYDfvsvfVXxK7kYb%2FNTcaXRyBYxVpaJQom%2Fc4%2B9uLgyeVLe3Jm7E4YF%2FRohueKW3gVOq7fFiwKva6L8q9gl%2FChwLvOIg1448W%2Fq63JXAabiu%2BBwISJNYqchVpXke92myQnYoCeag45vUv1ZcBiwZ%2B8vRKm3V4Y7xpNj8sl10EvYxzZ3XQToIZB4s3BWtY%2BDtC0ioHdsAfD6uZZgF1BZxAyO10I3aBG784rkpTQRnsjWayH%2F6SdYnw4ZbTaAj%2F9ppjyK6%2F%2FWdq8MhxGJCbBAxzngrldQf6wnkUSju5rR4q1wIKzUgB0dwaqWBJ2BcH76TcxH6K%2BriQiyDzWeArxlqemifg%2FLOE9yiS3uEhw6QR%2ByIsXavwpE5kYAYMKALADkPg1581Xkd4Z0novjwgNkPNg8dr3TFCAzHLQBe27QSRo9cvFKN3yVOJQzprd7cs1SntN5THYl89lUukEcrr0BV%2BF%2FjHmOidEijVZxHNkL8Vyk8vcM%2Bv3Z03qjAW8AwRZgrtVfPIzNgAaP1DL5lh5KYLu4CddYTT4QhBUun8rHjmniFsKTghlckvdj9WIkGh3YeHRz7ZbMLP0z9kGOpYBMVEU35AU2KP7Jwo%2FjSDdrrlHPx77p%2FCPgSvobMR9nuJBL0Qm1UXrewkUxSl%2FcLfWMYngyXz7spxBM7hBKDfHMZOcPbtVnWgobY0o03%2FzxWTR9ULoRmAr3Pohi6IHwiM%2B61ZPK%2F9QanAnU2JfEbUbEvm%2BtHjRGuLjj8kpI6K6SEi6wF5969TvnujQqlhyNwCj%2FCVCc0DZ&X-Amz-Signature=ec6818814c0c91fb57b01a2204147c6465c5fcecacf19794c7d0dec30e6b8b6d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=937e42f1b657ec35&x-notion-source=api)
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

