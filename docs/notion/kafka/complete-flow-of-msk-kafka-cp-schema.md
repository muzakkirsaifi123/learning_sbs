# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QZYWZL52%2F20261217%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261217T193718Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIEO6cfpv9CLfxfPa6s5reezJl2pdESIqvAIcjefCsS4iAiBLPzSOy8UtCMP8%2BicT6hde9iApR2ApxO0LWwTT1VKKrCqIBAi6%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMba5xu8Bl1hSZ5wCiKtwDhRq%2BiV%2BWQVfR6Wxpg%2BxF1krvvzpwvfTQJrIapn%2FGbA6aFzGgObjE2K5i%2FJrmqCTBab3meQUpHdPUrxKi4fHWZHdqP16dqebglWubA6UJlH%2FWsRqqmd3WaG6HkT7UqAnm5rflDpKmIUbVOWInA2Zwekw7vSzqd5tOKlQ2RQFFzRJrzHxut1%2Fb5ofobUFNsLurGFxwiZdfNwAwvdh4IQfEutWeWpFnhTAQYz1mAMclXV3BMqSQG5bMSQw5hkP4f6WQFiQw0ZEI1jsfeTRXTSSjRhqP%2BehNl4Hqxa7h0MXcDKyLRUP3MlOhdgbolKgD3Lg7ATEctAHRxoj%2FDo0NYdl4kH4SO6cnLoQYDT88AQKW9r09yVaRCEXJAKuVtKxLNAEOqJDOq54AkG%2FRXiJivPYojO0VaNaY34q08xcVahhRrkgNTo7Qqub%2B9KTRdEpnYKG3XNgwO5r25ReOE219wi5JE0HAzkpkC2iCr3MMKUNsZ6aIDi5ihACv55OvDGN0hYMkgDaCTl63wGkvcJi8s6Rf7LDC7Lv%2FDmf77q7rx39AGsv2JPsp026B%2FsxFU%2Bs8Zey%2FQuu1ZklS7W7KTIbqqWJLJAITCpWy4ntCfjw4vveW%2BW28m%2BCLivH0bhY2BTgw9LWQ2QY6pgERSxLxG919CUaap%2F7z%2FqvtBulqcpb%2FBavO2FWpxlOxHiktj%2FnmK5GhhPD8azUKTkM12s6EWgjRydae4dnOYlBfpx8TRzFEog7o0kbBcnvMthYV0XKXKjiqb7EZ1DjmRcBUJo%2FqtwUkFvDpBSGgOvu5zBCfzNqSr5pJ9ih211akFLbn2tkSfkt7r132i4feRdfffJYcQNoHIBWN92rOdo6XrcCuovMq&X-Amz-Signature=531a11d88bf97bb59655e2bc490f5a3a21033319c5a2becae6f2e9bb64074fb4&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=198e65aebd8b34d6&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QZYWZL52%2F20261217%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261217T193718Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIEO6cfpv9CLfxfPa6s5reezJl2pdESIqvAIcjefCsS4iAiBLPzSOy8UtCMP8%2BicT6hde9iApR2ApxO0LWwTT1VKKrCqIBAi6%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMba5xu8Bl1hSZ5wCiKtwDhRq%2BiV%2BWQVfR6Wxpg%2BxF1krvvzpwvfTQJrIapn%2FGbA6aFzGgObjE2K5i%2FJrmqCTBab3meQUpHdPUrxKi4fHWZHdqP16dqebglWubA6UJlH%2FWsRqqmd3WaG6HkT7UqAnm5rflDpKmIUbVOWInA2Zwekw7vSzqd5tOKlQ2RQFFzRJrzHxut1%2Fb5ofobUFNsLurGFxwiZdfNwAwvdh4IQfEutWeWpFnhTAQYz1mAMclXV3BMqSQG5bMSQw5hkP4f6WQFiQw0ZEI1jsfeTRXTSSjRhqP%2BehNl4Hqxa7h0MXcDKyLRUP3MlOhdgbolKgD3Lg7ATEctAHRxoj%2FDo0NYdl4kH4SO6cnLoQYDT88AQKW9r09yVaRCEXJAKuVtKxLNAEOqJDOq54AkG%2FRXiJivPYojO0VaNaY34q08xcVahhRrkgNTo7Qqub%2B9KTRdEpnYKG3XNgwO5r25ReOE219wi5JE0HAzkpkC2iCr3MMKUNsZ6aIDi5ihACv55OvDGN0hYMkgDaCTl63wGkvcJi8s6Rf7LDC7Lv%2FDmf77q7rx39AGsv2JPsp026B%2FsxFU%2Bs8Zey%2FQuu1ZklS7W7KTIbqqWJLJAITCpWy4ntCfjw4vveW%2BW28m%2BCLivH0bhY2BTgw9LWQ2QY6pgERSxLxG919CUaap%2F7z%2FqvtBulqcpb%2FBavO2FWpxlOxHiktj%2FnmK5GhhPD8azUKTkM12s6EWgjRydae4dnOYlBfpx8TRzFEog7o0kbBcnvMthYV0XKXKjiqb7EZ1DjmRcBUJo%2FqtwUkFvDpBSGgOvu5zBCfzNqSr5pJ9ih211akFLbn2tkSfkt7r132i4feRdfffJYcQNoHIBWN92rOdo6XrcCuovMq&X-Amz-Signature=021948d66a6d2e71773b92ef3af96dc394ae531ed8cc32b7b63784cded47a328&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=04beb81ccc5a5c42&x-notion-source=api)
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

