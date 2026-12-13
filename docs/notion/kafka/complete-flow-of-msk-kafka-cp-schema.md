# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664PY5UVJE%2F20261213%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261213T210826Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEJL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDe%2BRRS2q76DgXpoIVNBiDFba1JxuvWNa1HpYDyzUV%2BKwIgGmUlzAEwGd%2FVCEsLFagN6143GsbnPs7iRzGIzlqvvH4q%2FwMIWxAAGgw2Mzc0MjMxODM4MDUiDApjRPjnyI49MoBDIircA4ZmsZJrE6TxZRYUlz5i%2F3QzBKsXqB0EBLIgwAUl3ob3AhZ5HfE7BYnTMBLsbSd%2FHdxGCysxx8T2UMSOetJLQWdEL9xHJu0RrkfFFUcCJONlEf8aHW57j2%2BqjBuCQS6Bysp4FKb8gHjmd1FAyoDno%2B7xgj3cMfXF3S0NdkEuKph2W9jLNsSCZCONhs2OXR6dVmyXuImCYooOCCSXdzrC18VoaJQOLD2IGlCRfuQDJ44QzzUK5Cu0KOYaHP7yG7aRFkszc4dnMvp4WLPuQkBE64M7QO9%2Frf84FGYX9buDfMB%2FT8narU6SdMxpPaJlF9Rsisqc7hCmyysFYinvBZtz1hnnFYTyUsHqpFH06CmXksMLP8JqbQLrCg%2FTsXHbtHqFrPsAG7WemLLzgDwPANheq2upgRK8Bog%2FJI6PzF%2F6RP%2FJnvHNNda%2BoyVg8jKCITp3ItAYAVcGh%2FGd0%2BDgK6UstMXyxYaD%2BGhnekEwj6Ajqg7OvwW9V0FscmPFq5JlsW6ub6D3hWvIrAPAsEw6rsnjTpS6FyG6DnMGoNqzu0VkCUscNi%2BNcvtwCDwiie%2F6z9cmdconYgILkrTm2uB%2BOYYjLm65PNt3OLe%2FegvnV6bl9%2FBNbVXJJbOM2cdUFnWxMKq6%2B9gGOqUBKH46IX5olL5AHhwrlIZKAwelF5MYDrDMVjzSDDV%2FJXlG5HWhStGbJlQHkdG7n1SX7tiEc0n0pqE79zWN%2F%2BOYm5VUFH70s0ayhnuG%2FBZd4ItnOSaXpIiDxjGw%2B3JiNjnlNLwKARxRr3xlTdWLFf55RRt11kabgJaNd5RFI6Yjfk%2Be2ofW%2FzXYwngv9tlEODEOqbHeJ5YeUjo9IALjNoK4rxFUTE1Z&X-Amz-Signature=ca95c8d1c99c91b6e76390c97a8f8b5ef11d3718ab1772bda7ce25c832bd6ed3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e55e375f2f211082&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664PY5UVJE%2F20261213%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261213T210826Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEJL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDe%2BRRS2q76DgXpoIVNBiDFba1JxuvWNa1HpYDyzUV%2BKwIgGmUlzAEwGd%2FVCEsLFagN6143GsbnPs7iRzGIzlqvvH4q%2FwMIWxAAGgw2Mzc0MjMxODM4MDUiDApjRPjnyI49MoBDIircA4ZmsZJrE6TxZRYUlz5i%2F3QzBKsXqB0EBLIgwAUl3ob3AhZ5HfE7BYnTMBLsbSd%2FHdxGCysxx8T2UMSOetJLQWdEL9xHJu0RrkfFFUcCJONlEf8aHW57j2%2BqjBuCQS6Bysp4FKb8gHjmd1FAyoDno%2B7xgj3cMfXF3S0NdkEuKph2W9jLNsSCZCONhs2OXR6dVmyXuImCYooOCCSXdzrC18VoaJQOLD2IGlCRfuQDJ44QzzUK5Cu0KOYaHP7yG7aRFkszc4dnMvp4WLPuQkBE64M7QO9%2Frf84FGYX9buDfMB%2FT8narU6SdMxpPaJlF9Rsisqc7hCmyysFYinvBZtz1hnnFYTyUsHqpFH06CmXksMLP8JqbQLrCg%2FTsXHbtHqFrPsAG7WemLLzgDwPANheq2upgRK8Bog%2FJI6PzF%2F6RP%2FJnvHNNda%2BoyVg8jKCITp3ItAYAVcGh%2FGd0%2BDgK6UstMXyxYaD%2BGhnekEwj6Ajqg7OvwW9V0FscmPFq5JlsW6ub6D3hWvIrAPAsEw6rsnjTpS6FyG6DnMGoNqzu0VkCUscNi%2BNcvtwCDwiie%2F6z9cmdconYgILkrTm2uB%2BOYYjLm65PNt3OLe%2FegvnV6bl9%2FBNbVXJJbOM2cdUFnWxMKq6%2B9gGOqUBKH46IX5olL5AHhwrlIZKAwelF5MYDrDMVjzSDDV%2FJXlG5HWhStGbJlQHkdG7n1SX7tiEc0n0pqE79zWN%2F%2BOYm5VUFH70s0ayhnuG%2FBZd4ItnOSaXpIiDxjGw%2B3JiNjnlNLwKARxRr3xlTdWLFf55RRt11kabgJaNd5RFI6Yjfk%2Be2ofW%2FzXYwngv9tlEODEOqbHeJ5YeUjo9IALjNoK4rxFUTE1Z&X-Amz-Signature=c9eaf593827561f3279f0585a57350312c9b718680e8056e398466ac15f9d7a8&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=85f55f5d58306b1b&x-notion-source=api)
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

