# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TPZXO3N2%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T173109Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEMf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIFO8KtXxbcXpW3XzUWcRgnzE5DXdNJyO19JOdevwCdCpAiEA3cBLWsIXeKNtNOlxTRF%2Fra30loOQ3uWiIPlUcgBBjSEqlwQIj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDAETS%2BHemaYwZWu6QirrA9j%2FAbMGIBaCNhzgX%2FEuscFsW3%2B5pTtaSLpA%2BOe4Q1EFBX19HPVIREb9YPx2%2FeaeDKsqk1igi%2FGqUsEj3208Hzg9DbD4z%2FDaUt5OejIOc4fTxF4YkYJVxgXHVEQvq7QZMWqICmHhh24mDrSMRcy5Y5PR1qCoLmAKXcxvyTk4nzQwJpjv0Tw2Xi%2FsrHh9efEQMDZJr660wfhqZJt%2FO7UGFriFLD39CyBNNoAtczFRr1cT%2Bw6Mog%2F3XyirFbhROpge6ZG%2F5TvT76GTYCJYIMBQGJsGZ6AnNBCXRLwNxkTQYn399MmVcxOGvXJWrfwyrHnIiXgpZRHLeUrqJqUBmXhGCSGOCKWQ7bLVi87q3j4c3E2I9GozBw%2FEGoqG8lU9eqp0GrfKktAgKl5dPG60h9av7HThCrzj1xCEC3P%2B4dYMComq7DhKRD9gDGjuxP8UMNqDItwb3sbRZrtXSFcDmaMH5WvwS%2F6U3jMjkjY1tvsaNikJDpapSwuxtWtr8cmmL7C8v29IU8wnCJmQu3%2FC%2Fp2Egm7Dtcg5DiX8epIbL2%2BO0Fe9CpnS5lOrNqxFBNcZVVKcWW7h%2FYYCy2E3%2Flf%2FXb%2FJMtLvzzbTjZH2bOXzqRMDaO7YAcYI4xbMYq94ki0wybVsuVYHGJ6ieCK0r1nBMLGtv9kGOpYBPWjp6X7ExWW0bwf3oFx85skvSYqSWayrm%2Bel65KaHoYRZdAgwqXEbdPq%2FWWFPd0ihOARrQrDfX%2Bl%2BdtCVKauo1Kq68FMNSO2xZsIC9Cy%2FRh%2BozVzmkB33pu9fSWiCTHueU0tOS1zN4yOY1xNtidCVXYADFoHu5ubU9Z0MEr3%2BVjf%2BOUlGmd6InDcBrvz26DlBr9YibRQ&X-Amz-Signature=177ebe360421edb4e484b8d40880d63ec0c0d25c77361a225edeeeb70fc75f1b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e07790a6659f8b5f&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TPZXO3N2%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T173109Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEMf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIFO8KtXxbcXpW3XzUWcRgnzE5DXdNJyO19JOdevwCdCpAiEA3cBLWsIXeKNtNOlxTRF%2Fra30loOQ3uWiIPlUcgBBjSEqlwQIj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDAETS%2BHemaYwZWu6QirrA9j%2FAbMGIBaCNhzgX%2FEuscFsW3%2B5pTtaSLpA%2BOe4Q1EFBX19HPVIREb9YPx2%2FeaeDKsqk1igi%2FGqUsEj3208Hzg9DbD4z%2FDaUt5OejIOc4fTxF4YkYJVxgXHVEQvq7QZMWqICmHhh24mDrSMRcy5Y5PR1qCoLmAKXcxvyTk4nzQwJpjv0Tw2Xi%2FsrHh9efEQMDZJr660wfhqZJt%2FO7UGFriFLD39CyBNNoAtczFRr1cT%2Bw6Mog%2F3XyirFbhROpge6ZG%2F5TvT76GTYCJYIMBQGJsGZ6AnNBCXRLwNxkTQYn399MmVcxOGvXJWrfwyrHnIiXgpZRHLeUrqJqUBmXhGCSGOCKWQ7bLVi87q3j4c3E2I9GozBw%2FEGoqG8lU9eqp0GrfKktAgKl5dPG60h9av7HThCrzj1xCEC3P%2B4dYMComq7DhKRD9gDGjuxP8UMNqDItwb3sbRZrtXSFcDmaMH5WvwS%2F6U3jMjkjY1tvsaNikJDpapSwuxtWtr8cmmL7C8v29IU8wnCJmQu3%2FC%2Fp2Egm7Dtcg5DiX8epIbL2%2BO0Fe9CpnS5lOrNqxFBNcZVVKcWW7h%2FYYCy2E3%2Flf%2FXb%2FJMtLvzzbTjZH2bOXzqRMDaO7YAcYI4xbMYq94ki0wybVsuVYHGJ6ieCK0r1nBMLGtv9kGOpYBPWjp6X7ExWW0bwf3oFx85skvSYqSWayrm%2Bel65KaHoYRZdAgwqXEbdPq%2FWWFPd0ihOARrQrDfX%2Bl%2BdtCVKauo1Kq68FMNSO2xZsIC9Cy%2FRh%2BozVzmkB33pu9fSWiCTHueU0tOS1zN4yOY1xNtidCVXYADFoHu5ubU9Z0MEr3%2BVjf%2BOUlGmd6InDcBrvz26DlBr9YibRQ&X-Amz-Signature=c3d6ef0bf432b48b34485c5a498f9890c60cee18eef19e378a723d056d17c6bb&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=174baac8ce26b73e&x-notion-source=api)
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

