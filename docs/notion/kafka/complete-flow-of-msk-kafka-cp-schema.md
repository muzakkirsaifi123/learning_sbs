# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466R6IGFSL2%2F20261206%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261206T200911Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCDAL78HUFfGYTALP6IXBYqDuhP%2BkEovXTxke4KZBfRVwIgT2yAQT1dikPZK5aQSaaZ13ajZW2gwO7nh3AKtGRzooMqiAQItP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDKY80L3UEvRimmSqgCrcA22n27IaccWRMIGybNbwBmx6P7e722m0zUR8xEBeRplSvvZVRaSDzOGJSYy9Vfd156lYfnvgiNRjeco3Nd9wSKFZq9%2BJtrEAo%2BuwDnoXIMBEUuXnj5xvTnKfp%2BZeS9PGjxzBlwlOv2mk1E9OAFVYI6lPnkoK8vlf%2BCxLhSc%2FPsej1AA6R99s%2FAsZVAnVoE%2FAEkOZ0MLd%2B4DcCNPSKaSdkX%2FEcJ%2BAMS1bp9bTt0eoAkZMqjb39F3Dqnk7UrHLoexj6RhIVS0hWjI9U0UWGJCH3hJgd3ut4edEdCc4cXy5NHR%2FCO4ottblwiPfcc%2FmqEcfL0tWqG1%2BPR0lWQ1agCUuRKvIrK5JSMsDTAEpTnmRvoVZfwPbVhROetfnoyU9BgL0KApruTt6xrGYij26P0RV14QNoMRoBCfejGkL2tsnd4bshBzeccET0mNluCZLXRDGhwcbI6Pcw4F0H%2FSlm%2B%2BBM6xT19qK9uDZoN2FBG0prYClW0BcQGTsNCobY%2FxiM41Y9ohp2AGERqvlodj2a3gwx5NNdKeK42AZfdRuwtIBux8Uk8OSLv4Ena%2B5c5C%2FqZAP6Ehfh2fG68m6Kq57%2F%2FK1cFG6oY8hr6iWNFpp77vpzbKUHhYoiyuU0%2BoON7J1MOHm1tgGOqUBV%2FCpAnnHfKcPbLHkmpfJ0h915lX30qsGQIy3sX9pHj%2F6A1MM8LW78okZtNZHQOAVx%2Bm0MlEQB%2FtmLCtddmxlUqsg%2F6gMNCSdODsER3vHGwTySTU5gs6C5YxkbP3hmnWRpRQKdK9jphMiuB4Am6f3ipmF8HkBvhRSSCGi5u%2B%2FEOJvgPB508tr%2BGIH8Yx%2FWqqjfGC5wuoduk%2BnAuKLv2qgy7XyuqYK&X-Amz-Signature=e162ecc5a940ddfed52df73fc6ff77ab4db0a3faae89ea99f2b4c928cc179f04&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466R6IGFSL2%2F20261206%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261206T200911Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCDAL78HUFfGYTALP6IXBYqDuhP%2BkEovXTxke4KZBfRVwIgT2yAQT1dikPZK5aQSaaZ13ajZW2gwO7nh3AKtGRzooMqiAQItP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDKY80L3UEvRimmSqgCrcA22n27IaccWRMIGybNbwBmx6P7e722m0zUR8xEBeRplSvvZVRaSDzOGJSYy9Vfd156lYfnvgiNRjeco3Nd9wSKFZq9%2BJtrEAo%2BuwDnoXIMBEUuXnj5xvTnKfp%2BZeS9PGjxzBlwlOv2mk1E9OAFVYI6lPnkoK8vlf%2BCxLhSc%2FPsej1AA6R99s%2FAsZVAnVoE%2FAEkOZ0MLd%2B4DcCNPSKaSdkX%2FEcJ%2BAMS1bp9bTt0eoAkZMqjb39F3Dqnk7UrHLoexj6RhIVS0hWjI9U0UWGJCH3hJgd3ut4edEdCc4cXy5NHR%2FCO4ottblwiPfcc%2FmqEcfL0tWqG1%2BPR0lWQ1agCUuRKvIrK5JSMsDTAEpTnmRvoVZfwPbVhROetfnoyU9BgL0KApruTt6xrGYij26P0RV14QNoMRoBCfejGkL2tsnd4bshBzeccET0mNluCZLXRDGhwcbI6Pcw4F0H%2FSlm%2B%2BBM6xT19qK9uDZoN2FBG0prYClW0BcQGTsNCobY%2FxiM41Y9ohp2AGERqvlodj2a3gwx5NNdKeK42AZfdRuwtIBux8Uk8OSLv4Ena%2B5c5C%2FqZAP6Ehfh2fG68m6Kq57%2F%2FK1cFG6oY8hr6iWNFpp77vpzbKUHhYoiyuU0%2BoON7J1MOHm1tgGOqUBV%2FCpAnnHfKcPbLHkmpfJ0h915lX30qsGQIy3sX9pHj%2F6A1MM8LW78okZtNZHQOAVx%2Bm0MlEQB%2FtmLCtddmxlUqsg%2F6gMNCSdODsER3vHGwTySTU5gs6C5YxkbP3hmnWRpRQKdK9jphMiuB4Am6f3ipmF8HkBvhRSSCGi5u%2B%2FEOJvgPB508tr%2BGIH8Yx%2FWqqjfGC5wuoduk%2BnAuKLv2qgy7XyuqYK&X-Amz-Signature=bcfcd0f395edb30095a55a6c9a768f41639dc2227ea3b2d86b744a7ab42122e4&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

