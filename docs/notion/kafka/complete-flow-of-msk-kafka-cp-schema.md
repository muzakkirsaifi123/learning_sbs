# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WNQOW4AJ%2F20261130%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261130T221224Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFwaCXVzLXdlc3QtMiJHMEUCIEgq04Ir8OPRVYvHjvkJEjrqfgElBWqp9lxUIZ2A6JS9AiEAkUCpyh21CRsJEV72Q3CRIPH2jLju%2B4lpk96EU9HxPiwq%2FwMIJRAAGgw2Mzc0MjMxODM4MDUiDHu7t9NqyOLGHhVcbyrcAw4lIlSnsA4ZELzwhGu0Fw2NZod03GuP7eodNZMXLr%2FL8C8%2B96zVkDDDINnCBPkeiyufxs%2Fuf%2BHeFm1Tn4HUs6LTH9S8LgEoBkOG5%2BuNr1m2BM4jJLHGIaY00eUKUC3cxxVRB1ML5MqGQtaqL6RuhxWlArNPpnA62mV979Tc03RlMQS73zz1XBDYLp%2BbEVhWyuzmIbTXoVubxAwOPPd%2BKQ3aU4tRgpRUhZ0TKFHh%2BOCmWKPba%2FaFVRFSqx5cuik8sZcma5rRGatV20UYyu2k%2FyUpWQUnoDiNpdyZXelQPTEE8wVL%2BZYGNxTDLFCBUg58boT2dTlv2nrfWjXnVyYzY55ZKrZjl4coUFfrSXBrhzYOindh3so2OyC0zdtvYn6offL5sUgWQbzzBWhWSUP0PFc2WQ9sxxvgbD8vttTMLlitl91cE1HQl8rgDE6ndOGNeQ%2B6c82LEZFJEa5q0ybFQvtixLk2dWmUcrsN3VWFoYYApU3xIIJLB2UJc8XAukircv7VMwVwZDkLpgMMS9%2F2dKWuMYzW3kExhof9hVkCWUBihQZU805pmVfyJhvMojBegTZduHfxpIQFZV3Hu52zfJTRYCjRJD%2BN4D%2F%2FIQbxk0cMB46IqpE4ZRHafL%2B%2BMIOyt9gGOqUBq9ADfYR9P11iyKaGQWjfQ2DlwnVQnwC8Vz7qglB4bBVAQpBC4ml7TNbIuXhGuJIvYSyfRoksGfQUmgk%2B1nfpJLyYCaTe9OzfXBezH%2Bh7n3VFQSZWKzzxt7zhNVu9z%2B7vuf27d3uWGRW7o8cPoU2DQKnN8NEFgmiTzo%2BHKADRuZdtoT9zYVW3KIm7WByPzmVwYlYHfkD%2BMWlwTb5EDVhiZkrC7Tpl&X-Amz-Signature=27067113a43762471d2bdbe06548a09dd69a2bd616656a221f00b69807e69c82&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WNQOW4AJ%2F20261130%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261130T221224Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFwaCXVzLXdlc3QtMiJHMEUCIEgq04Ir8OPRVYvHjvkJEjrqfgElBWqp9lxUIZ2A6JS9AiEAkUCpyh21CRsJEV72Q3CRIPH2jLju%2B4lpk96EU9HxPiwq%2FwMIJRAAGgw2Mzc0MjMxODM4MDUiDHu7t9NqyOLGHhVcbyrcAw4lIlSnsA4ZELzwhGu0Fw2NZod03GuP7eodNZMXLr%2FL8C8%2B96zVkDDDINnCBPkeiyufxs%2Fuf%2BHeFm1Tn4HUs6LTH9S8LgEoBkOG5%2BuNr1m2BM4jJLHGIaY00eUKUC3cxxVRB1ML5MqGQtaqL6RuhxWlArNPpnA62mV979Tc03RlMQS73zz1XBDYLp%2BbEVhWyuzmIbTXoVubxAwOPPd%2BKQ3aU4tRgpRUhZ0TKFHh%2BOCmWKPba%2FaFVRFSqx5cuik8sZcma5rRGatV20UYyu2k%2FyUpWQUnoDiNpdyZXelQPTEE8wVL%2BZYGNxTDLFCBUg58boT2dTlv2nrfWjXnVyYzY55ZKrZjl4coUFfrSXBrhzYOindh3so2OyC0zdtvYn6offL5sUgWQbzzBWhWSUP0PFc2WQ9sxxvgbD8vttTMLlitl91cE1HQl8rgDE6ndOGNeQ%2B6c82LEZFJEa5q0ybFQvtixLk2dWmUcrsN3VWFoYYApU3xIIJLB2UJc8XAukircv7VMwVwZDkLpgMMS9%2F2dKWuMYzW3kExhof9hVkCWUBihQZU805pmVfyJhvMojBegTZduHfxpIQFZV3Hu52zfJTRYCjRJD%2BN4D%2F%2FIQbxk0cMB46IqpE4ZRHafL%2B%2BMIOyt9gGOqUBq9ADfYR9P11iyKaGQWjfQ2DlwnVQnwC8Vz7qglB4bBVAQpBC4ml7TNbIuXhGuJIvYSyfRoksGfQUmgk%2B1nfpJLyYCaTe9OzfXBezH%2Bh7n3VFQSZWKzzxt7zhNVu9z%2B7vuf27d3uWGRW7o8cPoU2DQKnN8NEFgmiTzo%2BHKADRuZdtoT9zYVW3KIm7WByPzmVwYlYHfkD%2BMWlwTb5EDVhiZkrC7Tpl&X-Amz-Signature=c5cb575e370c08c44e212846e6e8339298790fd91a055660b06ba3601edf742f&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

