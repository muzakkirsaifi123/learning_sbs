# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VVGSJ5LV%2F20261211%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261211T230513Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGYaCXVzLXdlc3QtMiJHMEUCIChjfvjBPBHaKaCcugGuBi9Jstya9lXWJPD33VCD%2BkmGAiEA%2B6cSDKWQITmmA3BKZuH7v0EMKDbleQE4KdckkAp%2BTv8q%2FwMILhAAGgw2Mzc0MjMxODM4MDUiDAko8T8pdcDIPwhBeSrcA%2BA6g4Rv%2B8g0rurC%2Fdjfd5j%2FO30zen%2Bip7UMCBvTXwsshlXR887V3kctwTVQWwKOXfCy9BoUwg40BvQzPySin9nGUaoFtFciHwN0SJLYuxklUp20dnvzhNje9LiCHLJ3QJDLxBH5VxruXeR1GiPc5oAobW86XjGe8xB%2BseGJLitmKEAHUNUg7jKTIggPon28WhRDivwvqkQsCjCEGrPXUnXSqLnJkZICzJLeAUgJXQ2J1PvGbKdALjyuoJsX4Wh6whc76%2F551bazwzqIkjKqwi5wHWBUD58MJ2CT4Db%2Boleodd24QmIWq0cCLNn3XOD5V59czipX4qATE%2B7fSsNDtvldJtGZ7K2L9P1gQ%2BheYER1o2%2BvqTDhDfbDP%2B9vo3C5zS5ogY13q1hUbgZ3IZmLn38drPzG%2BWBC70hqDqjA9%2B1Jw5hBOensYJG7pmIKOONEyNxjd%2BqXl6ZUISTK24HQlxTuuWWSOQPoQHNecTIM%2FTfh2mgMXS%2FFyBAx8wW3L7jwYmLX%2Blk9%2B81Wq8ozbCVaR5R541c4MAtvtVas%2F8w9KYzwPDLbXSpyQbbD4o0EToA1TgBVD4uhEsf946zrUk1JA5NDdiE5hizeEKZAYetGzRdGVKi7aryCd16ATi2BMLDa8dgGOqUBWhXqIuXNjCshznKSIKqnXNnarDR3SMTsxrt3sVObrs%2Bi%2FRKxDwWB7fA9wQeq%2FgpvK38CbjhXG%2F0DoIsz5e4NV4UiW18GmlG4dVEc37SPvwDqqbq2ntpssQUhy3V2K7gqSmPBS1Q02zxJq%2BfL1gCF0RAlYDj1d7TRhYnDTEcfBAHxrnbP6uvjylhOEZpEH%2FFS5LgerRJa%2BchfUHIuS0BMZETAGqA3&X-Amz-Signature=941dd5f60569277b823aaa3b41a9faf089f0b9200cce3745a45cc4d3ae4f02e9&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=8398a5c23a2390b4&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VVGSJ5LV%2F20261211%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261211T230513Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEGYaCXVzLXdlc3QtMiJHMEUCIChjfvjBPBHaKaCcugGuBi9Jstya9lXWJPD33VCD%2BkmGAiEA%2B6cSDKWQITmmA3BKZuH7v0EMKDbleQE4KdckkAp%2BTv8q%2FwMILhAAGgw2Mzc0MjMxODM4MDUiDAko8T8pdcDIPwhBeSrcA%2BA6g4Rv%2B8g0rurC%2Fdjfd5j%2FO30zen%2Bip7UMCBvTXwsshlXR887V3kctwTVQWwKOXfCy9BoUwg40BvQzPySin9nGUaoFtFciHwN0SJLYuxklUp20dnvzhNje9LiCHLJ3QJDLxBH5VxruXeR1GiPc5oAobW86XjGe8xB%2BseGJLitmKEAHUNUg7jKTIggPon28WhRDivwvqkQsCjCEGrPXUnXSqLnJkZICzJLeAUgJXQ2J1PvGbKdALjyuoJsX4Wh6whc76%2F551bazwzqIkjKqwi5wHWBUD58MJ2CT4Db%2Boleodd24QmIWq0cCLNn3XOD5V59czipX4qATE%2B7fSsNDtvldJtGZ7K2L9P1gQ%2BheYER1o2%2BvqTDhDfbDP%2B9vo3C5zS5ogY13q1hUbgZ3IZmLn38drPzG%2BWBC70hqDqjA9%2B1Jw5hBOensYJG7pmIKOONEyNxjd%2BqXl6ZUISTK24HQlxTuuWWSOQPoQHNecTIM%2FTfh2mgMXS%2FFyBAx8wW3L7jwYmLX%2Blk9%2B81Wq8ozbCVaR5R541c4MAtvtVas%2F8w9KYzwPDLbXSpyQbbD4o0EToA1TgBVD4uhEsf946zrUk1JA5NDdiE5hizeEKZAYetGzRdGVKi7aryCd16ATi2BMLDa8dgGOqUBWhXqIuXNjCshznKSIKqnXNnarDR3SMTsxrt3sVObrs%2Bi%2FRKxDwWB7fA9wQeq%2FgpvK38CbjhXG%2F0DoIsz5e4NV4UiW18GmlG4dVEc37SPvwDqqbq2ntpssQUhy3V2K7gqSmPBS1Q02zxJq%2BfL1gCF0RAlYDj1d7TRhYnDTEcfBAHxrnbP6uvjylhOEZpEH%2FFS5LgerRJa%2BchfUHIuS0BMZETAGqA3&X-Amz-Signature=da24d0b727abd3b276413f76b4b95096fee2e177bf3a7c41ab731974442caabc&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=b42369ca277c6cbe&x-notion-source=api)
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

