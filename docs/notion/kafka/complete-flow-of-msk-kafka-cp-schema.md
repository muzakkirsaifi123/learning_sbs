# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466REMEZVEN%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T214453Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEA4aCXVzLXdlc3QtMiJHMEUCIEnjqlcCGqzkYnwgqfYU79%2B3fIOEfdQYWtPc4uuuWeqBAiEAsExLBfh%2BMATCJjMwlr3Ks6kB0POd%2F62vaY%2FMZZBUFGUqlwQI1v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDGSBSdPuQfzEq0LnnSrrA%2B5R9MuRu5ZCUK6k0pyfNCi2SuymsYR7gzciGs0pVH%2BjOLlsU5o2%2FwQ97MqKI04PpUUiVWBBQPblVVDFCppz5f3mOGQfehp%2B7QnKNtp0a6hPiy0vX9aGJCoee6wVhccKjoXoJ8eQDmWOSI3daVOVxQ5t0qoA3ZkATN3XS%2BYS8lvc2KnQ36Ze%2BIP89lQAMq%2FK%2BpRmcK9GB%2FPtY1gtbHxGXPeN6iQA%2Fnv1DuC1cw5YtVCjgJJPEsuWAvhftwjYG%2BSzU6jXAX3mnwTC%2F%2FOQoHq4weCap674RLAnfofO2rimezIYqrsIOhfnJZJq%2FRydGWLfo%2FTBupAItor32re4ZqQ9TFZX9%2BsZVo0vBJrSf2ssuHND%2FL9y2C4tW4FkhEZ8WthSOWkAHWxjwQDxCgD%2BgsGYIwEAD%2FJtFGTBjGLIFstfcC4laCcJQmDt0v2uLeUKuohNCl%2BGfFMlHR%2F8wmh6B%2Fs%2BxAUD%2BsDpr1BR0X1ksaItor%2F2sdK5QPtMmsj5WiWxg8cxASwIvXej7V5oqeLgHeRs0nK4OAFQND5Y9iDffsL0MKaiOgBzAclkAkTRZxWENPtUrspDZHJ2eqQz149AqRQe%2F8HU8FT8IE5MjF5uvlrq9%2BUpO9gXEKVaq3yzYbz4PJGB1CkeJIPWvPFUWTf6MOHNltkGOpYBzjQFpHTkHKR4ONnUFbvFyY85sYMrOqj7P6ny0G2u0qPOPL6sum8%2F%2Fw6nBZEqtJgkpZz7q4bzIiH7fj9D57JZ7PLP8u9tfhDz2k8I5flLjfVwDYlyoV9CL1KDjanFt7c%2BT%2FSdn6xQW4uxCvOZCqPvk8uEhmKRsJdAirFxRniKawNhjDEsxpU4FWVDFUj4OerD0mJAnp9o&X-Amz-Signature=5462580e69b198146ddaf745e9956f60bd2b66cffd546cda571195f9581fc658&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=bc2b9b5031622cbf&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466REMEZVEN%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T214453Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEA4aCXVzLXdlc3QtMiJHMEUCIEnjqlcCGqzkYnwgqfYU79%2B3fIOEfdQYWtPc4uuuWeqBAiEAsExLBfh%2BMATCJjMwlr3Ks6kB0POd%2F62vaY%2FMZZBUFGUqlwQI1v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDGSBSdPuQfzEq0LnnSrrA%2B5R9MuRu5ZCUK6k0pyfNCi2SuymsYR7gzciGs0pVH%2BjOLlsU5o2%2FwQ97MqKI04PpUUiVWBBQPblVVDFCppz5f3mOGQfehp%2B7QnKNtp0a6hPiy0vX9aGJCoee6wVhccKjoXoJ8eQDmWOSI3daVOVxQ5t0qoA3ZkATN3XS%2BYS8lvc2KnQ36Ze%2BIP89lQAMq%2FK%2BpRmcK9GB%2FPtY1gtbHxGXPeN6iQA%2Fnv1DuC1cw5YtVCjgJJPEsuWAvhftwjYG%2BSzU6jXAX3mnwTC%2F%2FOQoHq4weCap674RLAnfofO2rimezIYqrsIOhfnJZJq%2FRydGWLfo%2FTBupAItor32re4ZqQ9TFZX9%2BsZVo0vBJrSf2ssuHND%2FL9y2C4tW4FkhEZ8WthSOWkAHWxjwQDxCgD%2BgsGYIwEAD%2FJtFGTBjGLIFstfcC4laCcJQmDt0v2uLeUKuohNCl%2BGfFMlHR%2F8wmh6B%2Fs%2BxAUD%2BsDpr1BR0X1ksaItor%2F2sdK5QPtMmsj5WiWxg8cxASwIvXej7V5oqeLgHeRs0nK4OAFQND5Y9iDffsL0MKaiOgBzAclkAkTRZxWENPtUrspDZHJ2eqQz149AqRQe%2F8HU8FT8IE5MjF5uvlrq9%2BUpO9gXEKVaq3yzYbz4PJGB1CkeJIPWvPFUWTf6MOHNltkGOpYBzjQFpHTkHKR4ONnUFbvFyY85sYMrOqj7P6ny0G2u0qPOPL6sum8%2F%2Fw6nBZEqtJgkpZz7q4bzIiH7fj9D57JZ7PLP8u9tfhDz2k8I5flLjfVwDYlyoV9CL1KDjanFt7c%2BT%2FSdn6xQW4uxCvOZCqPvk8uEhmKRsJdAirFxRniKawNhjDEsxpU4FWVDFUj4OerD0mJAnp9o&X-Amz-Signature=6f7a499103c7386a98a25add9372f79eef578f000d90aaa467962f95af7223e4&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=f6761be99b3ac98a&x-notion-source=api)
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

