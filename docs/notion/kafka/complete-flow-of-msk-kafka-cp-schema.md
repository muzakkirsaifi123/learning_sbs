# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WKM54EDO%2F20261224%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261224T011512Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCtOvi5Eb%2BRfDwj3NSMJkvyZzothoVQoIah1LRHEUCw8gIgFXF%2BTuXMs0jihx1AcJttv1dhj9XJVSL14dEAhj%2Fv8icqjgQIUBAAGgw2Mzc0MjMxODM4MDUiDF2G7bsrLX165F0npCrrA1WxfwDNSO2%2B4m3vYowTPgb1rZ7lgwVj5xt7iWkso1yCe9DR5czoVo%2BUcE1fMBHNIY4cOKaWzFyuFsL8yX0AXtBzyTIQeR5Q14VfLjqWyZsE5VBwrJIZTLMb6fG9vsh%2FmPlURHjQsDAL75ev7ptuRaJ1QtYZhETjeTS%2BrG6oqmmzuBhbSr2t4T6NZCC%2Bsh8CHXr2M9h0chbLumtKseL9D0vRkl9Vrdjp%2F9XEKYWmAve00BiEh%2Fp9phkkoTSS0SH9Yg%2Fkv5igr0mc0fTC47xwTFXXGryu55XM4FMZAVqpNvytGtqrhQl9jsgTAzXiZXmTuSf29z232v95bUpCUtra9ht6h%2FK0WytF0rSlkb5MZMsPERdKwWsq7s7GLWldU87L5KLcisJNpbR8qU54KmOPUVStLA97qPcz2FwFfW%2BkTVToeJ%2FNqWRLG9g3iQ90DKwgxqSQReAOPjj38g7SBWZSBU1j7cBwPrLJDm5SCB%2FiJnx0PK6Cw9Dkc8kcokkA%2BmbdR3OpNgjPlMArP%2Bw3KyzNGFIb2eTfCJPp%2B%2BAWGE2Io3lhxzCoAPPvT5zLZk0nKoVwhHtpFSWEftUg160DUvzKOtP2K7KxlW0TY4WCyq7ovYXdfDeHexOZv0mHXxPk2gSx8vwdrKHiAJpM%2FwCjMJussdkGOpYBypxGR3%2FubXab%2FxsAGXjilrfFj72EEETUHfYHxRpexWu2kO4toGw3uRo5Fshf58xrc4wfrIwvY1iSNsZxTNUQ32xHE7zWjKF66O7uptLYk%2FnqeE5dsru52JVuieB9fkbncvzq0RA7zKroXCxfo3xwYGjnXxv43b7H0bT%2FSFYOl7BH0yENkbbzr9IkP0fXlYuzK6Fypku0&X-Amz-Signature=85f116d0da8a31e9d0f008e31abe25854917821b81afcde30ebe2ad2365e33cc&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=dee8ba24df4f6024&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WKM54EDO%2F20261224%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261224T011512Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCtOvi5Eb%2BRfDwj3NSMJkvyZzothoVQoIah1LRHEUCw8gIgFXF%2BTuXMs0jihx1AcJttv1dhj9XJVSL14dEAhj%2Fv8icqjgQIUBAAGgw2Mzc0MjMxODM4MDUiDF2G7bsrLX165F0npCrrA1WxfwDNSO2%2B4m3vYowTPgb1rZ7lgwVj5xt7iWkso1yCe9DR5czoVo%2BUcE1fMBHNIY4cOKaWzFyuFsL8yX0AXtBzyTIQeR5Q14VfLjqWyZsE5VBwrJIZTLMb6fG9vsh%2FmPlURHjQsDAL75ev7ptuRaJ1QtYZhETjeTS%2BrG6oqmmzuBhbSr2t4T6NZCC%2Bsh8CHXr2M9h0chbLumtKseL9D0vRkl9Vrdjp%2F9XEKYWmAve00BiEh%2Fp9phkkoTSS0SH9Yg%2Fkv5igr0mc0fTC47xwTFXXGryu55XM4FMZAVqpNvytGtqrhQl9jsgTAzXiZXmTuSf29z232v95bUpCUtra9ht6h%2FK0WytF0rSlkb5MZMsPERdKwWsq7s7GLWldU87L5KLcisJNpbR8qU54KmOPUVStLA97qPcz2FwFfW%2BkTVToeJ%2FNqWRLG9g3iQ90DKwgxqSQReAOPjj38g7SBWZSBU1j7cBwPrLJDm5SCB%2FiJnx0PK6Cw9Dkc8kcokkA%2BmbdR3OpNgjPlMArP%2Bw3KyzNGFIb2eTfCJPp%2B%2BAWGE2Io3lhxzCoAPPvT5zLZk0nKoVwhHtpFSWEftUg160DUvzKOtP2K7KxlW0TY4WCyq7ovYXdfDeHexOZv0mHXxPk2gSx8vwdrKHiAJpM%2FwCjMJussdkGOpYBypxGR3%2FubXab%2FxsAGXjilrfFj72EEETUHfYHxRpexWu2kO4toGw3uRo5Fshf58xrc4wfrIwvY1iSNsZxTNUQ32xHE7zWjKF66O7uptLYk%2FnqeE5dsru52JVuieB9fkbncvzq0RA7zKroXCxfo3xwYGjnXxv43b7H0bT%2FSFYOl7BH0yENkbbzr9IkP0fXlYuzK6Fypku0&X-Amz-Signature=a1880ddbf35bf38b6be6a5255bad72ec69eafb2e85d02fdd42636658f8a6a2fa&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=8b43cd8ad579d7dd&x-notion-source=api)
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

