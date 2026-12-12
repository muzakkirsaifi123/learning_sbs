# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YRXI5KVR%2F20261212%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261212T141608Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHYaCXVzLXdlc3QtMiJHMEUCIALFA%2Ft9pDkGL7WCVruI%2F%2FPlHRmgavVPb%2FhdDJJAKDiwAiEA1WqLmzJxuktUFy6FjZrW4OO01ae7gPisFCmhXlOW4wEq%2FwMIPhAAGgw2Mzc0MjMxODM4MDUiDF6cC1%2FuS62DqVqO1SrcA0OFX2fXxfwWwvnnWfCwnavs%2FCFzmFfERB%2BfUoo6tMgR6qYgiZNrUdWqbKl%2BGbmxcEsOrpXNBcKwHTntyFVa2kgm7cGBSpysZ6IeKYZx304QCwLDOLjvUVPS3gSk0L4WLcgSh1zbJ54oygwSDTdEMR0SwkUIQujZIz9QrjydfSIjvmHZAdor3pS0sM5QeTdIyb96Sur6%2FmBqa%2BpG%2FcBWIlbtfoH0z0ndBXqFso0pN85jVcOt31lTBLvXK1M1qxFY9aqzebpHTR3MWbqp5DQQJVji7pJf5SB8ptY3MtDeRgV0eyUu2XKYmWjnFhGR%2BLX19yr0KaXsWziJdSETPL779ja6shhpWR2BqMvLkYRSC6rboV7mz0y%2FXbebrNRndWdwfnGHS05MvzSECEQQZsOrbcCqDNTwEfSVuhTT724Evfcpfe5ywkGJzjEc6vfI%2FAsbnaYQlzScqu6xdYYB6Btx0AYWvZz6rbPvjscnK%2FeQ3FYBWCZzQGqF%2FUdc8i%2FDXuozyFIf86rn5xta5a8B7uWewln%2FbEwuZrmX4NRGVEIIyTaNsaNNCn%2BLiqAtQG106y%2FtF7wg0ubNbTtNiUncAd%2Bsy%2BKPHBg%2Fa1T%2FXF035zeGTD78d%2FUJgIkmP6qCjQIWMNOY9dgGOqUBqEWbEIniIXnY%2FYnrOtF0tv6eZ2WVDtTVjBgpaK1AjvwU9W7MJ9brms08B%2Bex0CYezoTE9ukSmWPRJTun6%2B9907ZAkm19DnMR%2B4D3XqDhfwTYH%2BKYYjADuWaoYGus%2B4NEU565wKkDsXA2juQgEtCAbLpr2C%2FgY2iEALJNPDqO2MqbyJr8DiVCQ9JEVmfq5cmbX20IJLsZdx2Ox0SVyafsgf2JRAjO&X-Amz-Signature=0664e884e9e0b083fafd1d282ef511bc3d33fa71de0cc836e9e667477966ea67&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=12753271fc426448&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YRXI5KVR%2F20261212%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261212T141608Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHYaCXVzLXdlc3QtMiJHMEUCIALFA%2Ft9pDkGL7WCVruI%2F%2FPlHRmgavVPb%2FhdDJJAKDiwAiEA1WqLmzJxuktUFy6FjZrW4OO01ae7gPisFCmhXlOW4wEq%2FwMIPhAAGgw2Mzc0MjMxODM4MDUiDF6cC1%2FuS62DqVqO1SrcA0OFX2fXxfwWwvnnWfCwnavs%2FCFzmFfERB%2BfUoo6tMgR6qYgiZNrUdWqbKl%2BGbmxcEsOrpXNBcKwHTntyFVa2kgm7cGBSpysZ6IeKYZx304QCwLDOLjvUVPS3gSk0L4WLcgSh1zbJ54oygwSDTdEMR0SwkUIQujZIz9QrjydfSIjvmHZAdor3pS0sM5QeTdIyb96Sur6%2FmBqa%2BpG%2FcBWIlbtfoH0z0ndBXqFso0pN85jVcOt31lTBLvXK1M1qxFY9aqzebpHTR3MWbqp5DQQJVji7pJf5SB8ptY3MtDeRgV0eyUu2XKYmWjnFhGR%2BLX19yr0KaXsWziJdSETPL779ja6shhpWR2BqMvLkYRSC6rboV7mz0y%2FXbebrNRndWdwfnGHS05MvzSECEQQZsOrbcCqDNTwEfSVuhTT724Evfcpfe5ywkGJzjEc6vfI%2FAsbnaYQlzScqu6xdYYB6Btx0AYWvZz6rbPvjscnK%2FeQ3FYBWCZzQGqF%2FUdc8i%2FDXuozyFIf86rn5xta5a8B7uWewln%2FbEwuZrmX4NRGVEIIyTaNsaNNCn%2BLiqAtQG106y%2FtF7wg0ubNbTtNiUncAd%2Bsy%2BKPHBg%2Fa1T%2FXF035zeGTD78d%2FUJgIkmP6qCjQIWMNOY9dgGOqUBqEWbEIniIXnY%2FYnrOtF0tv6eZ2WVDtTVjBgpaK1AjvwU9W7MJ9brms08B%2Bex0CYezoTE9ukSmWPRJTun6%2B9907ZAkm19DnMR%2B4D3XqDhfwTYH%2BKYYjADuWaoYGus%2B4NEU565wKkDsXA2juQgEtCAbLpr2C%2FgY2iEALJNPDqO2MqbyJr8DiVCQ9JEVmfq5cmbX20IJLsZdx2Ox0SVyafsgf2JRAjO&X-Amz-Signature=426247635d11f0e505c22a1d4b0a8b28fddd4cc281cf598d85d904ef8012291f&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=7c96c02e4de468da&x-notion-source=api)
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

