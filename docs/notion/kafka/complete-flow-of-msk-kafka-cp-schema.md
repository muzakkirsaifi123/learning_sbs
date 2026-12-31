# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466W4CHROVD%2F20261231%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261231T140809Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDsaCXVzLXdlc3QtMiJHMEUCIANXEY3weCddHAqc2pTSKDJSzMEMOKnLFNHMXFfBq%2F%2BDAiEAuDXKGmGdwlT4D94EXixeQJek7h7b3%2BnAIEsdFbtbnhoqjgQIAxAAGgw2Mzc0MjMxODM4MDUiDPiP1XUXxwF0mxCvMCrrA24anhpIZu8hzipyh9A9Q4VnYbJjrR4N4OOzNntOZTjDxtCkTRFSTJ4F2slPqaTc95mUrxCGQYkSFfLYrEOGTFiW%2FDwhgvaQdFg95sxuMiRdrsNflp6DjoyHbQCJ3Ly9bN16mpRH9kGGuvBtUIBK2j0fcXOhitGyVQl%2BglNYh9AdfG%2BfMatBP8OthFBi0XKYQQBsIeWVntQGzxevb9GwlNO5G02aF6KfFFiVJCbZBt1pvdlXYLudkL1AHa0D50MfOuyanyp0WPgrDbwFHrIvCx1%2BkU1u1osJN%2F74kRAocmAnROMNNXgZbMybQwuQgI%2B0p6vpbJPLlbGRHDwSK202hREAB%2FsTXZZaJW84vap%2FvnEWOW1i2Kpeq%2BH4uGED7hf0lV8Ac3r%2BMICLKF0EcEqNxMAUb5GNPfBxhdhK7Dox7jIhycOz5EVUpIjIO%2FGE45iZhm0I60F0FvlkaZyUvvI8WCie9oPXtRiIZ%2Bta%2BpdKeWGw0YsBt2HFj19wUMetmRG%2BYFl%2FJ2rtiFTATRzvfIqSpL%2B%2BVXPgYH9FFA51vDpUd%2BAK6JG7hTD2i%2FRSSk0RBkGnxF6tdhbrhop0o3l%2FoZCo%2BhUdFkvV%2F99rU2aje%2BdKMBDGFiHqO4b5XoW8KNhOcQe1usJz5g3iaom%2Fq81JMI3a2NkGOpYBMGMSh3Ta4%2FSMLyXPtOLRQfOFEdqZTrDcE2%2Bo8pMD8qL7Tp8ZSK6ajzF%2FmKq4KWUTEt%2F21WMmN8jvx0rWbPHN2MYSNXu7f2fwd8oY%2FnZovqPZqrRClPVv6fB%2BzkB5SVBzBzgSJ9s2iAPCUCgOz2XGNRRRNRWamk9M%2F5FA3SbDZPNmh7eUeKtGoNUgsj5pTBVJSnUHyaew&X-Amz-Signature=e7ff61f83f6afd45ca88cf366ba59b585a639480f1eb5b6cafc4c6917369e89d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=03f43c7ea913273f&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466W4CHROVD%2F20261231%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261231T140809Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDsaCXVzLXdlc3QtMiJHMEUCIANXEY3weCddHAqc2pTSKDJSzMEMOKnLFNHMXFfBq%2F%2BDAiEAuDXKGmGdwlT4D94EXixeQJek7h7b3%2BnAIEsdFbtbnhoqjgQIAxAAGgw2Mzc0MjMxODM4MDUiDPiP1XUXxwF0mxCvMCrrA24anhpIZu8hzipyh9A9Q4VnYbJjrR4N4OOzNntOZTjDxtCkTRFSTJ4F2slPqaTc95mUrxCGQYkSFfLYrEOGTFiW%2FDwhgvaQdFg95sxuMiRdrsNflp6DjoyHbQCJ3Ly9bN16mpRH9kGGuvBtUIBK2j0fcXOhitGyVQl%2BglNYh9AdfG%2BfMatBP8OthFBi0XKYQQBsIeWVntQGzxevb9GwlNO5G02aF6KfFFiVJCbZBt1pvdlXYLudkL1AHa0D50MfOuyanyp0WPgrDbwFHrIvCx1%2BkU1u1osJN%2F74kRAocmAnROMNNXgZbMybQwuQgI%2B0p6vpbJPLlbGRHDwSK202hREAB%2FsTXZZaJW84vap%2FvnEWOW1i2Kpeq%2BH4uGED7hf0lV8Ac3r%2BMICLKF0EcEqNxMAUb5GNPfBxhdhK7Dox7jIhycOz5EVUpIjIO%2FGE45iZhm0I60F0FvlkaZyUvvI8WCie9oPXtRiIZ%2Bta%2BpdKeWGw0YsBt2HFj19wUMetmRG%2BYFl%2FJ2rtiFTATRzvfIqSpL%2B%2BVXPgYH9FFA51vDpUd%2BAK6JG7hTD2i%2FRSSk0RBkGnxF6tdhbrhop0o3l%2FoZCo%2BhUdFkvV%2F99rU2aje%2BdKMBDGFiHqO4b5XoW8KNhOcQe1usJz5g3iaom%2Fq81JMI3a2NkGOpYBMGMSh3Ta4%2FSMLyXPtOLRQfOFEdqZTrDcE2%2Bo8pMD8qL7Tp8ZSK6ajzF%2FmKq4KWUTEt%2F21WMmN8jvx0rWbPHN2MYSNXu7f2fwd8oY%2FnZovqPZqrRClPVv6fB%2BzkB5SVBzBzgSJ9s2iAPCUCgOz2XGNRRRNRWamk9M%2F5FA3SbDZPNmh7eUeKtGoNUgsj5pTBVJSnUHyaew&X-Amz-Signature=c4d4c96fca0c41c4df66460c66f250fbeaac93d7fcfc682cd9366a01c5e28a0d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=1b57f03ccf7b4a51&x-notion-source=api)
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

