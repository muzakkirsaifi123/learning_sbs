# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RDKA35IC%2F20261202%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261202T145844Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIb%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJFMEMCIHDxve6eD5fDUVHv8fdM3pbyMuGjxNI4ztUzclFo2If9Ah8tX9ymnJdhxDpWM68oaeAxTqH%2BjHxRPHW0%2B1ZAbFwUKv8DCE8QABoMNjM3NDIzMTgzODA1Igxk0ktey55mafY5oroq3ANBQL517DhgQ5imBO%2BLbkSk2Mu7YWiF%2FvoEvc5F11jYpK64CBo7RMVUfwHSRM7byZGCFwQNwXseHNbNWxSCXurH7dHZmhm0LF0%2FN%2BmR9kHK7Fr1yYoim%2BQwJbysRBK%2BSFUmFkQpDZgBOzs%2Btz9FbXKYJPf6gCLXnDY0%2Bsr%2FxgEHYBgnkYHYLBSIG7b6uUEWYcdKCYTwyCIpFkkjySzuTYH9jbmlA0nVXUFZt4y3ssigS5QhAXocKTpJKqpOIwrfj88xyTZuyGTFCIoSMFPo9sQnPDnrgk20kcdId3u4O1FRmPEuaEbwZU3B%2Bt7vfz8N4cA1IhYRE6kL4uQ68VFkSbnyjQ1PdE%2Fte0MjRl0acN6GbTxXQMvVN%2Boxses0UNbZuz0GBJg9HV2MnHrEAV6p9zxZs3bZDgMHxKjius74ior8MHEKg12FPFf4QQAcC1%2Fvcvo1MrKZ0RhFvKY5sJ%2FQx0jtNjJHEzqPs54j1O6sDOqMleWqMdXxySfIp2%2B%2B16lxGg7BOGO6L1TE%2B9ijh4SGrtifLBELQ9PBZb6WTDWHHXXQCAdEqDXn4D6plHxvFCPM5F4k73orNdYk3X9dbqM8FMxdxvqhGeYUz80qfbnFSkFrV%2F%2FhTFdo5%2Bi3H5Ou7TDuzMDYBjqnATJhwkI3IGzoFSgg5ZYrBFcZH8085Os2x7ibvFgr%2BJfQniOicQoKL8fS%2B5GLgW8Eypw9bFGD8wc4GzUtmY5aDT0%2F63mA3G1vFyA0nnzH38uiTi%2BNkY3FRWw1NFJ08QxckQJD9X76OEUXphEEeEGPD3A0XPo3k%2Bl9azmzf8g9ByT51%2BcHj0YSCNmqPtBbloX%2BmMTlNoY4NP3KckTMEwFIumgHFwnSTEYF&X-Amz-Signature=2e103dbc7f38a9de047cfa19b4827af101a52184ae231d0b8861c1160f94355e&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RDKA35IC%2F20261202%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261202T145844Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIb%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJFMEMCIHDxve6eD5fDUVHv8fdM3pbyMuGjxNI4ztUzclFo2If9Ah8tX9ymnJdhxDpWM68oaeAxTqH%2BjHxRPHW0%2B1ZAbFwUKv8DCE8QABoMNjM3NDIzMTgzODA1Igxk0ktey55mafY5oroq3ANBQL517DhgQ5imBO%2BLbkSk2Mu7YWiF%2FvoEvc5F11jYpK64CBo7RMVUfwHSRM7byZGCFwQNwXseHNbNWxSCXurH7dHZmhm0LF0%2FN%2BmR9kHK7Fr1yYoim%2BQwJbysRBK%2BSFUmFkQpDZgBOzs%2Btz9FbXKYJPf6gCLXnDY0%2Bsr%2FxgEHYBgnkYHYLBSIG7b6uUEWYcdKCYTwyCIpFkkjySzuTYH9jbmlA0nVXUFZt4y3ssigS5QhAXocKTpJKqpOIwrfj88xyTZuyGTFCIoSMFPo9sQnPDnrgk20kcdId3u4O1FRmPEuaEbwZU3B%2Bt7vfz8N4cA1IhYRE6kL4uQ68VFkSbnyjQ1PdE%2Fte0MjRl0acN6GbTxXQMvVN%2Boxses0UNbZuz0GBJg9HV2MnHrEAV6p9zxZs3bZDgMHxKjius74ior8MHEKg12FPFf4QQAcC1%2Fvcvo1MrKZ0RhFvKY5sJ%2FQx0jtNjJHEzqPs54j1O6sDOqMleWqMdXxySfIp2%2B%2B16lxGg7BOGO6L1TE%2B9ijh4SGrtifLBELQ9PBZb6WTDWHHXXQCAdEqDXn4D6plHxvFCPM5F4k73orNdYk3X9dbqM8FMxdxvqhGeYUz80qfbnFSkFrV%2F%2FhTFdo5%2Bi3H5Ou7TDuzMDYBjqnATJhwkI3IGzoFSgg5ZYrBFcZH8085Os2x7ibvFgr%2BJfQniOicQoKL8fS%2B5GLgW8Eypw9bFGD8wc4GzUtmY5aDT0%2F63mA3G1vFyA0nnzH38uiTi%2BNkY3FRWw1NFJ08QxckQJD9X76OEUXphEEeEGPD3A0XPo3k%2Bl9azmzf8g9ByT51%2BcHj0YSCNmqPtBbloX%2BmMTlNoY4NP3KckTMEwFIumgHFwnSTEYF&X-Amz-Signature=947ea73d96cf7229a53dd8ad77f00d24a1572f297bb2aed75201740af90eca08&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

