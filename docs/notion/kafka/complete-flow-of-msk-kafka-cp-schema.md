# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46677WII2ED%2F20261225%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261225T011011Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQDbKFov5wQDwQm1I0RZ%2BvSJKCYopafExBE9JnLNHFG7mwIhAMG1CcH%2BuBskNw8EvuULLRufLVCf%2F%2Bkox9o%2BcArD%2FB79Ko4ECGgQABoMNjM3NDIzMTgzODA1IgxBQCw2CDh2zeRHu8Mq6wPrpM0ebEtzGLiPfcP7i9gDhr%2F4g2ygxOn7qlTQ8PfH%2BMtlOo8MyAfZcvlK6F7CTN7PBRJz6eP5k3aaXmcHT%2FIDVysZ37z3HMBUHon01P681wLGcRIKxAOIFYxExxXi37BsIRDnsr9I40IdPCA9Qr3yGOkoh19dDFaUPK5KS2Gzn9bceYpnwZU8AHG9LXxy5Up%2FHZ0xh78kRBw3MJBbKu7MWxElRSkiTffmiuo2gqMsJVxke06E5TBTErev8q4u4qZca0aZ2TNHHSBw3V90uNafn8T%2FrE0POZFq2Huu67x5l6qloCZ01M6hor9NntaG5GwVDFS25XJ4wY2t3wRJd3CAmwXRklP25HmiwhCCOvfkeWY2kRjKKKGEHJjIOktLYuNJw6msO8r2EhW4zDJnykrvCk2OOXp6jqxcLqMvxArmhydpYNVjhq0fPcvSZrmgQgBFYUK69Lw4ZhvmRJ56IFJmhO3MvB2QjfLi9yJdGDXUByjjN7ldj812BjK3AVyZKxd367gfcipRZvYVq3pMFfkyak6fnxX9mBI%2FSGDpUBv2X%2ByFqI%2BnvSDQTZCVCZ14r9odguLIm28Qih9XFqpgsOXMnJMgkkVN4hzrbMVcH%2F6ZITpyzMFkPcBxxctLyR6uwoQ6bVhF%2FUt2b1pW1jCc0bbZBjqVAS1UDAQ8z2jy1Svu4Ffpf4k5G%2BzDe28mv1xH%2FF8zskP1xKzB9outYCWZYu6R7P26gf5sHXUTtL%2B9G4YTexHKgzoUOv9iWMAbrGzPgnNKHtnxXzGJt%2BhwqedSbB%2F2VuYFeUn%2BF%2Fyg09ANDI6kPHxN6%2FAW6s8zE2cRiwLNBqR42zH2FgEdCw59SlbvEha5ADoO5R3j4w66&X-Amz-Signature=a01e9b71a16c74eac0bcdca22dd04aa5c3b98677e9ecb908e70b8d0fc217d80d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e141dfaa73b8b67b&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46677WII2ED%2F20261225%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261225T011011Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQDbKFov5wQDwQm1I0RZ%2BvSJKCYopafExBE9JnLNHFG7mwIhAMG1CcH%2BuBskNw8EvuULLRufLVCf%2F%2Bkox9o%2BcArD%2FB79Ko4ECGgQABoMNjM3NDIzMTgzODA1IgxBQCw2CDh2zeRHu8Mq6wPrpM0ebEtzGLiPfcP7i9gDhr%2F4g2ygxOn7qlTQ8PfH%2BMtlOo8MyAfZcvlK6F7CTN7PBRJz6eP5k3aaXmcHT%2FIDVysZ37z3HMBUHon01P681wLGcRIKxAOIFYxExxXi37BsIRDnsr9I40IdPCA9Qr3yGOkoh19dDFaUPK5KS2Gzn9bceYpnwZU8AHG9LXxy5Up%2FHZ0xh78kRBw3MJBbKu7MWxElRSkiTffmiuo2gqMsJVxke06E5TBTErev8q4u4qZca0aZ2TNHHSBw3V90uNafn8T%2FrE0POZFq2Huu67x5l6qloCZ01M6hor9NntaG5GwVDFS25XJ4wY2t3wRJd3CAmwXRklP25HmiwhCCOvfkeWY2kRjKKKGEHJjIOktLYuNJw6msO8r2EhW4zDJnykrvCk2OOXp6jqxcLqMvxArmhydpYNVjhq0fPcvSZrmgQgBFYUK69Lw4ZhvmRJ56IFJmhO3MvB2QjfLi9yJdGDXUByjjN7ldj812BjK3AVyZKxd367gfcipRZvYVq3pMFfkyak6fnxX9mBI%2FSGDpUBv2X%2ByFqI%2BnvSDQTZCVCZ14r9odguLIm28Qih9XFqpgsOXMnJMgkkVN4hzrbMVcH%2F6ZITpyzMFkPcBxxctLyR6uwoQ6bVhF%2FUt2b1pW1jCc0bbZBjqVAS1UDAQ8z2jy1Svu4Ffpf4k5G%2BzDe28mv1xH%2FF8zskP1xKzB9outYCWZYu6R7P26gf5sHXUTtL%2B9G4YTexHKgzoUOv9iWMAbrGzPgnNKHtnxXzGJt%2BhwqedSbB%2F2VuYFeUn%2BF%2Fyg09ANDI6kPHxN6%2FAW6s8zE2cRiwLNBqR42zH2FgEdCw59SlbvEha5ADoO5R3j4w66&X-Amz-Signature=c3b8a737391a2536100f43d455b3c480db674c9df5b272a3c2c9c6573f69377d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=d1f9404862f2f865&x-notion-source=api)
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

