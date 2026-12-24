# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667BSKKLHO%2F20261224%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261224T095853Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEJL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCJm4GlXjzKm2t%2Fpi18tpMWW7gNiFrJ8VlpqMhtVH7pmAIgd9s5KSB3L0mFPzwsBKMXqEkTsurt4b%2BFq8j592akVt0qjgQIWhAAGgw2Mzc0MjMxODM4MDUiDJpLJa9U8ielTnbcECrrA0aiM3t7xIXlnkm%2BkOOqDSz387%2Fw%2FLEXK00YigC%2FfC4RbhBv70YRjTvu%2FrZ5VhBGR%2BqN37SjLA%2FWgC%2Bl9ZxxPqeFyjxbnPuDUDSpAN0dKBNJVkBQOk5brghowXmxjQB08VcVJqg%2FIGFg5QD1PUQjAXz4xChDLeHNdt4CfjqzRRGEMMI2N9eCfsZjphPmFDQ%2F8MAFMdwxRmElMPbUYulVmIV45DCdqITDQG8BL5U6gJBeRlSfjWGRj3gSIAQkIhHDeHq610nfG1QpkdF7CWUj99r5irVt1VykVgnApdnRlPiFq5mvFACFY0xtVZpGXRhYGJW2xrdjtFgyttumO8rtZNzLMWVA5iBQpZ1jwyVBNW6lw%2B4%2Bvps8r4E47rLVhc46w%2FX9ZaVh8tP9CRMiLZ2JA%2FsyP6Rf7NCVr43%2BPIUqwmmRlIqJE%2BW78f5vdgDe7FndYNUP8IB4Gn6ZZgswktXnhvA%2BWG2mFtgWuXCXI810sNApE7VXkKj9T7qbJwkRQrN%2FhYK6XEbqdcWWrNWsL%2B%2BarMxaGuW3W94nuxkj0u7qZ8sAFrCDuBp0nyj5jf2tyQBDd5RA7%2FdwU5TZSvMPdp6JxCZw00rcGUtQ6i3yE%2FY5bajFRrPRPP1MtnN%2BWhaaI8zj963GTbnAGay2QpM8MPvRs9kGOpYBLthm%2FEPbhxVJltJC8NdM7XsUhtTHJJh5aoXa8gIQ10QPcgyBm9pLLsQL2%2Be0PV8r%2B60fTjSSptPDhCnl2StHwBXkPOuWHtMrm7YQsJlpFnPFbI0DmMsR8z%2Frzj8Xc%2ByJ4WdsI3JYCpaWVMPXRnsriD0PciAJqTzzUk53PEDBL225fMwbiiNkzQoOyNhVL5zyyx4AGb6e&X-Amz-Signature=447e7e92e5f844b4c64c04abffd8e56161c35c42468a5b6f3e72eb6c8f0497ef&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=a422b8f2c4ae72f9&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667BSKKLHO%2F20261224%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261224T095853Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEJL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCJm4GlXjzKm2t%2Fpi18tpMWW7gNiFrJ8VlpqMhtVH7pmAIgd9s5KSB3L0mFPzwsBKMXqEkTsurt4b%2BFq8j592akVt0qjgQIWhAAGgw2Mzc0MjMxODM4MDUiDJpLJa9U8ielTnbcECrrA0aiM3t7xIXlnkm%2BkOOqDSz387%2Fw%2FLEXK00YigC%2FfC4RbhBv70YRjTvu%2FrZ5VhBGR%2BqN37SjLA%2FWgC%2Bl9ZxxPqeFyjxbnPuDUDSpAN0dKBNJVkBQOk5brghowXmxjQB08VcVJqg%2FIGFg5QD1PUQjAXz4xChDLeHNdt4CfjqzRRGEMMI2N9eCfsZjphPmFDQ%2F8MAFMdwxRmElMPbUYulVmIV45DCdqITDQG8BL5U6gJBeRlSfjWGRj3gSIAQkIhHDeHq610nfG1QpkdF7CWUj99r5irVt1VykVgnApdnRlPiFq5mvFACFY0xtVZpGXRhYGJW2xrdjtFgyttumO8rtZNzLMWVA5iBQpZ1jwyVBNW6lw%2B4%2Bvps8r4E47rLVhc46w%2FX9ZaVh8tP9CRMiLZ2JA%2FsyP6Rf7NCVr43%2BPIUqwmmRlIqJE%2BW78f5vdgDe7FndYNUP8IB4Gn6ZZgswktXnhvA%2BWG2mFtgWuXCXI810sNApE7VXkKj9T7qbJwkRQrN%2FhYK6XEbqdcWWrNWsL%2B%2BarMxaGuW3W94nuxkj0u7qZ8sAFrCDuBp0nyj5jf2tyQBDd5RA7%2FdwU5TZSvMPdp6JxCZw00rcGUtQ6i3yE%2FY5bajFRrPRPP1MtnN%2BWhaaI8zj963GTbnAGay2QpM8MPvRs9kGOpYBLthm%2FEPbhxVJltJC8NdM7XsUhtTHJJh5aoXa8gIQ10QPcgyBm9pLLsQL2%2Be0PV8r%2B60fTjSSptPDhCnl2StHwBXkPOuWHtMrm7YQsJlpFnPFbI0DmMsR8z%2Frzj8Xc%2ByJ4WdsI3JYCpaWVMPXRnsriD0PciAJqTzzUk53PEDBL225fMwbiiNkzQoOyNhVL5zyyx4AGb6e&X-Amz-Signature=a2501bf35ddb9bad9ed0d340c4b07b5a02ee16af2b1d19ed232e5a3677bce8a6&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=ebb6941170662729&x-notion-source=api)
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

