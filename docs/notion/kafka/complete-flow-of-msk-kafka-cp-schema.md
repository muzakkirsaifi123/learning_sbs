# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667ZQGN5LQ%2F20261209%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261209T201854Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDQaCXVzLXdlc3QtMiJHMEUCIBvC8t2Vufl5jV%2FXsfJqFjEcBu4TXFtNXh5TEmCo9DTuAiEAmnPDWQurJMbzxX65UpHG4M4F71fm8pCli1X%2BpGce3eQqiAQI%2FP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDPHiWbd7OS8lxgTNRSrcAy8qSDKQopEAGgc0BjNDyf5jY6%2FtDB8bijcRT%2BpK4UCRaoC6F9xKZqKebxG4%2BYBg2gtv%2FZby8SoggXozlMf4LMyqNJSY801%2FZGd7tuVwArp167CVEX0lbg%2F6Zq9shEBaCfMFfwTN%2BJveIGSFVtD3oo5EHAk63HwC1ORwuEdxQaGip%2BqtQqBgxQYY8DgGMz9ruyqGba1LUcX06vV1D4zmDUMIjNwk4JiM94AZYss3bpi97XHymAmbpHFixXTDj1wUMh8sSTJIz2%2BM0dlH%2BiDoNVLMmMAr0aXtiTspSIJWgUGVNDqwzrWkOB7Wx014m8YIDxNGfQ7vKQsCfOD46DDArufN0S6f5%2BiGbkyf3vn8gQI7aM2AoY1wOjhH1htLk%2BaTYS%2FpgVQBtiYTwjj9jdXXTrBGGmrtzG56ZB%2FOVQETbXCovl6bKh%2B6XBx7zRYjBm9G9AyJowYa3%2Fa8yfpU7r8tPcmlhmZhwXcfwbNSRFOUP%2B5vilHDKDQma0oHtNZeNOjkB27%2FjWqDKRYn9dMlcpRyDsp8Zvfy%2BI6DGHfUtqR80XfX0F9JCNP05DZwu0vqr9LVm%2BU6gff%2F1ovsi9YcOLSmgaitZN0w9dTch26m9mTLN9ay2mmTIxTPvZAbVd6tMKjX5tgGOqUB7%2BPDLffZosuHslI2Rs42IUwSQTedHcrwh0xJ4fWPbrENPzqqazqxxPi6MTJAkbHFH9x5J3ZfWl7i19I6Dn8TKyMaNjoih8pH%2Fzdf810iDbO77%2BDfUkBYRnZYXX3%2B6a7749qwfjWXI6z7vVyogWrnfwCyaiB%2FccdH3vIneNbJ6cuDTFCWXkvYYFmFvmO%2BQtPno8fjfyG93d3zIf%2BhBOxepNZTwrRf&X-Amz-Signature=c4e4dfa31180713f652958c2aa0f6b4056524cb207c4b0c82c3cb0d2c163169c&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667ZQGN5LQ%2F20261209%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261209T201854Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDQaCXVzLXdlc3QtMiJHMEUCIBvC8t2Vufl5jV%2FXsfJqFjEcBu4TXFtNXh5TEmCo9DTuAiEAmnPDWQurJMbzxX65UpHG4M4F71fm8pCli1X%2BpGce3eQqiAQI%2FP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDPHiWbd7OS8lxgTNRSrcAy8qSDKQopEAGgc0BjNDyf5jY6%2FtDB8bijcRT%2BpK4UCRaoC6F9xKZqKebxG4%2BYBg2gtv%2FZby8SoggXozlMf4LMyqNJSY801%2FZGd7tuVwArp167CVEX0lbg%2F6Zq9shEBaCfMFfwTN%2BJveIGSFVtD3oo5EHAk63HwC1ORwuEdxQaGip%2BqtQqBgxQYY8DgGMz9ruyqGba1LUcX06vV1D4zmDUMIjNwk4JiM94AZYss3bpi97XHymAmbpHFixXTDj1wUMh8sSTJIz2%2BM0dlH%2BiDoNVLMmMAr0aXtiTspSIJWgUGVNDqwzrWkOB7Wx014m8YIDxNGfQ7vKQsCfOD46DDArufN0S6f5%2BiGbkyf3vn8gQI7aM2AoY1wOjhH1htLk%2BaTYS%2FpgVQBtiYTwjj9jdXXTrBGGmrtzG56ZB%2FOVQETbXCovl6bKh%2B6XBx7zRYjBm9G9AyJowYa3%2Fa8yfpU7r8tPcmlhmZhwXcfwbNSRFOUP%2B5vilHDKDQma0oHtNZeNOjkB27%2FjWqDKRYn9dMlcpRyDsp8Zvfy%2BI6DGHfUtqR80XfX0F9JCNP05DZwu0vqr9LVm%2BU6gff%2F1ovsi9YcOLSmgaitZN0w9dTch26m9mTLN9ay2mmTIxTPvZAbVd6tMKjX5tgGOqUB7%2BPDLffZosuHslI2Rs42IUwSQTedHcrwh0xJ4fWPbrENPzqqazqxxPi6MTJAkbHFH9x5J3ZfWl7i19I6Dn8TKyMaNjoih8pH%2Fzdf810iDbO77%2BDfUkBYRnZYXX3%2B6a7749qwfjWXI6z7vVyogWrnfwCyaiB%2FccdH3vIneNbJ6cuDTFCWXkvYYFmFvmO%2BQtPno8fjfyG93d3zIf%2BhBOxepNZTwrRf&X-Amz-Signature=63170edcdb58bd2ec4650ba701b6f3d889595d53cf6eb902294bc6c7bd3f6fe7&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

