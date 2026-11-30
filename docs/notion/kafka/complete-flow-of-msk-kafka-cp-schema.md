# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VMPJQDJS%2F20261130%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261130T071932Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEE4aCXVzLXdlc3QtMiJHMEUCIQCdhpP7CSbVdCUXcb8A2REmvHZzA0ceWwMI3s1QwR5yMgIgbkTnk92MUXWR5at6YJ6shPGtM1BXxryEXeOPLWIA834q%2FwMIFhAAGgw2Mzc0MjMxODM4MDUiDJL8nuB7oJPtw96wSircA3XFbm%2Fq9Zww%2F1aX5hmfTi%2FjL5rAnTzXrRp6DX%2Fy0DrSiI%2FWEaGY6IwITCvn%2Btcaa6b%2BQ8RRZd7rs5foiMON3NUsw1BiRqiIIzUgwCf0oQobacpqnoGvDrntY4lo%2B7PYdV%2FiT5xnzP6HRz5WB8Vl5jCvczjzW%2FH%2BIU0PzGDr7R5D8CW8tiWe0FFgs4TVzdFihtj7grvG5xFlN8v9TG6v2XovDpmA87bWODD9C%2BzKk1ekwOE5sjaaxFtzSjDfV1k013jodwYV%2FGzKKUwxZp3h7NK7mZh%2BGAKERKRKjsr5o2piL2E5H2Pw43%2F1gFcP%2BkseiXmzv%2BicLz3FyPcKcdms%2FI8cAWoSc23I9EZAAw6xQoj%2FFmxiCok3noabErq9C9BjXTr9Xtox2q%2BvGmZl4Z%2B1yiS7qbfh%2BwI3GQijdZOWfw5vBc%2FCMrWmhTrhx6%2BfXkZ%2BQmXqNedFepKtE3cPME1YMkFMG%2BT1gtUEecnaryOTvh6iJIV27mjmc17htzy2YIwnqQo4JTCU0qhvYlULOx27anhq2ahFLh%2F14AIZ9MXeBcw%2BoyRRPYGAz1kKjR99vKHwn5kJ6jvB1IXf90V3mc5G9pNovUrZVU8WYxFDd1yUu7SLPudjCTcsH%2BgBuwhPMPePtNgGOqUBRcVhv%2FT2o%2FBaUbrNEv2F5tIcDp84UPJu7pjaE6ZPlcLh1IsIUgAtsijxz1oVRVVc9lEU9xxW4E%2FhkO5CHgHZMI8BUrAnATgSnjO5WN1P5j4LdfBqUk17qc5Ts3Y8lbyDLDKmkonSbqFpucbcz6EYjgOFsdwxkQYyZxJB%2BoKt71FcjVaDbqxI%2Fq%2FoQ3qzpzFLzf%2FSphE63c6zYbhIkhYtBjhrHbhq&X-Amz-Signature=6cb980f375e363e1063b4d11223b64b1b27747966d93d8aa3844b650bcf8b799&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VMPJQDJS%2F20261130%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261130T071932Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEE4aCXVzLXdlc3QtMiJHMEUCIQCdhpP7CSbVdCUXcb8A2REmvHZzA0ceWwMI3s1QwR5yMgIgbkTnk92MUXWR5at6YJ6shPGtM1BXxryEXeOPLWIA834q%2FwMIFhAAGgw2Mzc0MjMxODM4MDUiDJL8nuB7oJPtw96wSircA3XFbm%2Fq9Zww%2F1aX5hmfTi%2FjL5rAnTzXrRp6DX%2Fy0DrSiI%2FWEaGY6IwITCvn%2Btcaa6b%2BQ8RRZd7rs5foiMON3NUsw1BiRqiIIzUgwCf0oQobacpqnoGvDrntY4lo%2B7PYdV%2FiT5xnzP6HRz5WB8Vl5jCvczjzW%2FH%2BIU0PzGDr7R5D8CW8tiWe0FFgs4TVzdFihtj7grvG5xFlN8v9TG6v2XovDpmA87bWODD9C%2BzKk1ekwOE5sjaaxFtzSjDfV1k013jodwYV%2FGzKKUwxZp3h7NK7mZh%2BGAKERKRKjsr5o2piL2E5H2Pw43%2F1gFcP%2BkseiXmzv%2BicLz3FyPcKcdms%2FI8cAWoSc23I9EZAAw6xQoj%2FFmxiCok3noabErq9C9BjXTr9Xtox2q%2BvGmZl4Z%2B1yiS7qbfh%2BwI3GQijdZOWfw5vBc%2FCMrWmhTrhx6%2BfXkZ%2BQmXqNedFepKtE3cPME1YMkFMG%2BT1gtUEecnaryOTvh6iJIV27mjmc17htzy2YIwnqQo4JTCU0qhvYlULOx27anhq2ahFLh%2F14AIZ9MXeBcw%2BoyRRPYGAz1kKjR99vKHwn5kJ6jvB1IXf90V3mc5G9pNovUrZVU8WYxFDd1yUu7SLPudjCTcsH%2BgBuwhPMPePtNgGOqUBRcVhv%2FT2o%2FBaUbrNEv2F5tIcDp84UPJu7pjaE6ZPlcLh1IsIUgAtsijxz1oVRVVc9lEU9xxW4E%2FhkO5CHgHZMI8BUrAnATgSnjO5WN1P5j4LdfBqUk17qc5Ts3Y8lbyDLDKmkonSbqFpucbcz6EYjgOFsdwxkQYyZxJB%2BoKt71FcjVaDbqxI%2Fq%2FoQ3qzpzFLzf%2FSphE63c6zYbhIkhYtBjhrHbhq&X-Amz-Signature=20902a9301eac38e94fcae614c5eaf5d640e10c1782f2c46cbe2978592b7c8eb&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

