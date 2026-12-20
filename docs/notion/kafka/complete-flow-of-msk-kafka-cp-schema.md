# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667NSJGVVI%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T170331Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDcaCXVzLXdlc3QtMiJHMEUCIDty2VVJ1fFESUL9itQxAg8Rjx6lsQFIkFkxt3RuKnj1AiEA49eSEwn0k2VvdDyi%2Bi7VE9rC%2FVdEkZlcWD5KeJVXcx0qjgQIABAAGgw2Mzc0MjMxODM4MDUiDDFwiCwmqbZlNQW82irrAx82Wq8FadwD2YgtENo1ZV0BOXJDQMLTpUn3cC9t7ExJiiTZRL3twXJCroFmLztGThI%2BIENRGSRNhPJDcwNfC8PP0DWdo2DiR9D7bsBVY8f5PgTnO%2BCyXAeqzr%2BopGAW%2FLqsSE5XZsOIgRKkQA1yahbP3UdPfV6ZEwW6IFldOLX%2FbWiWMsqfp%2FnKQbGSBJnkDju%2FpzMzMLLA3dv7KJ%2BJnvDkiXFtBT3Y3Wpiv%2FpT5ELn%2FydlJGgrUyZBtf112w3Nnb06oddu31ZuFFPrrqBtG4EAkk7VsVW2zOXmnHWs0%2BZ8QpH9779ioiTRNYe0AhwX%2BMcA5fAh8IDGJu%2Bxn4DCaPpeMemo5NwYLQn2ZCrbgfVFx%2B8HOt0yH5PiMbYhzlbpLmYNXFSd%2Fkt9vRElgQVdwMAQAmmUu1VN3Ujox3FDMScP1liAroCo1abN98Q5oEXirWWzIahABD197H6ghJ323d%2FYhFRhyMp%2FF6XnaAixXRoP%2BBK5Oz7%2FxpyENhOXTMvehiiTy%2FzerUV3lg873m%2BdNIDMkJOoD3sxY8sbkszcEroyrwOHYSkoej%2BZqhLIKfGmNffveFznB8FHrxBcZ0tbDNkwnfHclTHivMaSs%2F3GeTMCP1nscVYsv9LBm7KJvfhcMzgnnbnXb5xQfh6aMKfVn9kGOpYBDMdKfAdPPDCnXRhOC7wppfsYImb6zd6P%2FLbYhl573WiQlUnx8Ljm7uwk9kKOVEzU2h2rmWi2%2BeqwuYjw8yH2NhKVWfihkI791DuvyeyrbEPugTePcFvUKO%2BeL8LmgQ7uKRXfO7APdT8jEpTz5YiUGuiAMRC0LUKLvEJEHwZmM0Xi50nJFoBpnjHrkkrDTeungMrXrtzQ&X-Amz-Signature=f0c6b06a55128b5121802030ca1318c1997eb6c45d738f3077ff2efe30617807&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=efe521a5fb7d8226&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667NSJGVVI%2F20261220%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261220T170331Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDcaCXVzLXdlc3QtMiJHMEUCIDty2VVJ1fFESUL9itQxAg8Rjx6lsQFIkFkxt3RuKnj1AiEA49eSEwn0k2VvdDyi%2Bi7VE9rC%2FVdEkZlcWD5KeJVXcx0qjgQIABAAGgw2Mzc0MjMxODM4MDUiDDFwiCwmqbZlNQW82irrAx82Wq8FadwD2YgtENo1ZV0BOXJDQMLTpUn3cC9t7ExJiiTZRL3twXJCroFmLztGThI%2BIENRGSRNhPJDcwNfC8PP0DWdo2DiR9D7bsBVY8f5PgTnO%2BCyXAeqzr%2BopGAW%2FLqsSE5XZsOIgRKkQA1yahbP3UdPfV6ZEwW6IFldOLX%2FbWiWMsqfp%2FnKQbGSBJnkDju%2FpzMzMLLA3dv7KJ%2BJnvDkiXFtBT3Y3Wpiv%2FpT5ELn%2FydlJGgrUyZBtf112w3Nnb06oddu31ZuFFPrrqBtG4EAkk7VsVW2zOXmnHWs0%2BZ8QpH9779ioiTRNYe0AhwX%2BMcA5fAh8IDGJu%2Bxn4DCaPpeMemo5NwYLQn2ZCrbgfVFx%2B8HOt0yH5PiMbYhzlbpLmYNXFSd%2Fkt9vRElgQVdwMAQAmmUu1VN3Ujox3FDMScP1liAroCo1abN98Q5oEXirWWzIahABD197H6ghJ323d%2FYhFRhyMp%2FF6XnaAixXRoP%2BBK5Oz7%2FxpyENhOXTMvehiiTy%2FzerUV3lg873m%2BdNIDMkJOoD3sxY8sbkszcEroyrwOHYSkoej%2BZqhLIKfGmNffveFznB8FHrxBcZ0tbDNkwnfHclTHivMaSs%2F3GeTMCP1nscVYsv9LBm7KJvfhcMzgnnbnXb5xQfh6aMKfVn9kGOpYBDMdKfAdPPDCnXRhOC7wppfsYImb6zd6P%2FLbYhl573WiQlUnx8Ljm7uwk9kKOVEzU2h2rmWi2%2BeqwuYjw8yH2NhKVWfihkI791DuvyeyrbEPugTePcFvUKO%2BeL8LmgQ7uKRXfO7APdT8jEpTz5YiUGuiAMRC0LUKLvEJEHwZmM0Xi50nJFoBpnjHrkkrDTeungMrXrtzQ&X-Amz-Signature=955dbac09c54843526a65f74a4cc1b20a87572ed43cffd875bcb0cad43e20a11&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=d166aa9a5856fc40&x-notion-source=api)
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

