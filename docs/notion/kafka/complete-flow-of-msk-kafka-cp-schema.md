# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663Y2YJRAI%2F20270101%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270101T060147Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEwaCXVzLXdlc3QtMiJHMEUCIQCG7ERDqSo0IRgQJipRynrS3OaKEksEpyVAraA%2FP2ZmfQIgR5mRI8vjindZ2isJX33qIAoiZdUMEp3S8dJ%2BEOiZGKcqjgQIFRAAGgw2Mzc0MjMxODM4MDUiDCJWKt%2BhF%2F7xvpmMeSrrA5RzwTGlxuORXWt2jbQYvIT6UVb4KV1edTzrqmC6jOGyI7j4zdApwAf%2FTS3a7LiLg29XvdPgIA%2B8eTQKoyDU8tGY9ftp4BwpCyvHMuj7OJD1qRZyyfItSLvHhI61RaPsPaOvCpnEXsyKQCXgUisy2QZsQUijGpttKRdatzZQItMd3GG%2FF6tVZs3f9%2FKsXXic7O2VVlxmaf2lhfqZSRF6ur64oHJG82enKTnfmf9ne4Dg3TlXHDwWuOTbmFcMMLPE444T9d7hTdWl5M83UBC8rlvnas566gfTCd72stk4FT%2BzpXHz6EFsFHh6ZQeXowVGpZaXA4AertDMNRjnGKPokcw5r8BC0yFQuz%2FAskYW4xCE9QKz87zgyoCWAW9PMTFMplwLzT07kWGGWQOp03MDreNRouW7BvciFrkirqWcIZvLNz96pStC3jZrjAuKN3jSj5EMgWAVGzFLY4zOtYV%2F9GgU9sewfWMY%2FHrpHRUJOc%2BLsxx9n0%2F7aKWxeK93PsA89joLoPwvkVBwZTgJLOFr5sdUKKUpS7MaFxm8DISCWt03iedoX8Vs6akFJZl86VNGdzGCM18wZwiHBMtQafNXfsmoOdv3yljdZZJ%2FHJkb47pdFLabYz6wez9cffyhQhYSxcNKwQAjPa1ZwC6cMLDF3NkGOpYBQBZcCU%2FI18%2FfXVRz4u4VWCVWh7RiZarb8Ysdv7E7xMNAPqx5KeSxQ1eLK0nfUgdD4dJvQMvUfK5bTUTvdd0rgzCdgbV2BoZePbxVGPDWXZ4okNEthu%2FXdmggSoM4skg0d3z3ZtKt6whUIBQP8%2FCJoigESqvPt2qi9c2OWr1RD6l4Svsj7HbVO6XUnGddbaaWXy5e2p2P&X-Amz-Signature=23ff47409e82d6d133b69534ea478d393ff5c1e3e412d8d58245aceb6e90c2b9&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=1f55b21dbeb104be&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663Y2YJRAI%2F20270101%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270101T060147Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEwaCXVzLXdlc3QtMiJHMEUCIQCG7ERDqSo0IRgQJipRynrS3OaKEksEpyVAraA%2FP2ZmfQIgR5mRI8vjindZ2isJX33qIAoiZdUMEp3S8dJ%2BEOiZGKcqjgQIFRAAGgw2Mzc0MjMxODM4MDUiDCJWKt%2BhF%2F7xvpmMeSrrA5RzwTGlxuORXWt2jbQYvIT6UVb4KV1edTzrqmC6jOGyI7j4zdApwAf%2FTS3a7LiLg29XvdPgIA%2B8eTQKoyDU8tGY9ftp4BwpCyvHMuj7OJD1qRZyyfItSLvHhI61RaPsPaOvCpnEXsyKQCXgUisy2QZsQUijGpttKRdatzZQItMd3GG%2FF6tVZs3f9%2FKsXXic7O2VVlxmaf2lhfqZSRF6ur64oHJG82enKTnfmf9ne4Dg3TlXHDwWuOTbmFcMMLPE444T9d7hTdWl5M83UBC8rlvnas566gfTCd72stk4FT%2BzpXHz6EFsFHh6ZQeXowVGpZaXA4AertDMNRjnGKPokcw5r8BC0yFQuz%2FAskYW4xCE9QKz87zgyoCWAW9PMTFMplwLzT07kWGGWQOp03MDreNRouW7BvciFrkirqWcIZvLNz96pStC3jZrjAuKN3jSj5EMgWAVGzFLY4zOtYV%2F9GgU9sewfWMY%2FHrpHRUJOc%2BLsxx9n0%2F7aKWxeK93PsA89joLoPwvkVBwZTgJLOFr5sdUKKUpS7MaFxm8DISCWt03iedoX8Vs6akFJZl86VNGdzGCM18wZwiHBMtQafNXfsmoOdv3yljdZZJ%2FHJkb47pdFLabYz6wez9cffyhQhYSxcNKwQAjPa1ZwC6cMLDF3NkGOpYBQBZcCU%2FI18%2FfXVRz4u4VWCVWh7RiZarb8Ysdv7E7xMNAPqx5KeSxQ1eLK0nfUgdD4dJvQMvUfK5bTUTvdd0rgzCdgbV2BoZePbxVGPDWXZ4okNEthu%2FXdmggSoM4skg0d3z3ZtKt6whUIBQP8%2FCJoigESqvPt2qi9c2OWr1RD6l4Svsj7HbVO6XUnGddbaaWXy5e2p2P&X-Amz-Signature=48841bc55ca21434071c09702bddc2538b5f6bdf06664c237da069c235c4bce5&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=52ed8488ccdd5183&x-notion-source=api)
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

