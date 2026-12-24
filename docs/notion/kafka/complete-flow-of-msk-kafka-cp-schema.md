# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RROKV6H3%2F20261224%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261224T183038Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEJj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDwZgq6%2BSWDfHg8qk%2Bg9JUXBlbfOEVF2W7azirEEhcymAIgakTf19D1%2FxEp3jzbx78eZLk9uwV1Dwhz5DRmWsVm0voqjgQIYBAAGgw2Mzc0MjMxODM4MDUiDO0%2BUj2OrBlvcuPSuCrrA38yYt9A%2BTqbnbar1De5qHl6SLaXSuuEQGSxJE9GqvPHwf7MH%2FoDCqKbd9G4weWdN5LSH4WNiccfeSnLQUzTGOC8Z0av7TpSebDhg6lBgmThWu3sUIdjXsBwdWYdwJaZc8XGfoGt3WwwFNx3gsM%2BnftCU2Ku%2FWItdV00LMm8Bv9nLiBlzbsVlF%2BBN8RaI4teAbaK0JYv2p68oleAMV6r%2FtR0RinmJW6OOEaDdj5up65NzW40wZn7klVie40RzNmWT6f9JmpHM4G7qrg67RHcr7R9lPkGs1FmTopnljjLqYTcgr%2BnSwBle9RmibiR%2BR%2BMYzgBN9vlSRezOdSZapSpXFcae96SDCOnRQtzhYS7mI2DKTEY0eEFc6qRGehNHFNe9ueIOU%2FNRgdY4aIi0UFZ3mcIE%2B8kGhykx1xtzMV89E9B4e4H8VFHPOFlXfIsQ%2Fo38opsPNJ1XvvVRjlcqXOXtACLYG65x5GIR7gy1CEEDdQo25zwmFXhXi4dbz9PxeyVLuYJEP8w%2F3rkRsmDXzRRp4EdHhik4dM%2FGBJDo4QLHsoRHdydjDyzyDvCIHq6S7Ts5qXajir8xi3R5ZiObKDKHQDu%2F2dHg%2FZcx8L3tnk%2BnuMRsyflj8WDw%2BjxYBBShhLY2q1YXea9njcwL3g1MNrytNkGOpYB19SAUg0A3vRXPfQ2z1lOEzpm3Vf9V9seSi4OuUU71d4gAidBgMO1kr3an2PWxk3LRqmo5oOaleI3C2C%2Fkz64awq7raTKqvVoC9IkAdfjqpqzjaSkMgPNc7qEgaoJcNbJ9ohkklzm7HCBQOwrwupcQOXfD%2BpPDOTSTnihDabJhCUZyUI%2F72hdOY1nFM7wVzQ01AajQmGV&X-Amz-Signature=85112b6a64a97a34245198112a736631b7056075347a2da11a0e1c9c0e8d48d3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=2917706c565a537a&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RROKV6H3%2F20261224%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261224T183038Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEJj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDwZgq6%2BSWDfHg8qk%2Bg9JUXBlbfOEVF2W7azirEEhcymAIgakTf19D1%2FxEp3jzbx78eZLk9uwV1Dwhz5DRmWsVm0voqjgQIYBAAGgw2Mzc0MjMxODM4MDUiDO0%2BUj2OrBlvcuPSuCrrA38yYt9A%2BTqbnbar1De5qHl6SLaXSuuEQGSxJE9GqvPHwf7MH%2FoDCqKbd9G4weWdN5LSH4WNiccfeSnLQUzTGOC8Z0av7TpSebDhg6lBgmThWu3sUIdjXsBwdWYdwJaZc8XGfoGt3WwwFNx3gsM%2BnftCU2Ku%2FWItdV00LMm8Bv9nLiBlzbsVlF%2BBN8RaI4teAbaK0JYv2p68oleAMV6r%2FtR0RinmJW6OOEaDdj5up65NzW40wZn7klVie40RzNmWT6f9JmpHM4G7qrg67RHcr7R9lPkGs1FmTopnljjLqYTcgr%2BnSwBle9RmibiR%2BR%2BMYzgBN9vlSRezOdSZapSpXFcae96SDCOnRQtzhYS7mI2DKTEY0eEFc6qRGehNHFNe9ueIOU%2FNRgdY4aIi0UFZ3mcIE%2B8kGhykx1xtzMV89E9B4e4H8VFHPOFlXfIsQ%2Fo38opsPNJ1XvvVRjlcqXOXtACLYG65x5GIR7gy1CEEDdQo25zwmFXhXi4dbz9PxeyVLuYJEP8w%2F3rkRsmDXzRRp4EdHhik4dM%2FGBJDo4QLHsoRHdydjDyzyDvCIHq6S7Ts5qXajir8xi3R5ZiObKDKHQDu%2F2dHg%2FZcx8L3tnk%2BnuMRsyflj8WDw%2BjxYBBShhLY2q1YXea9njcwL3g1MNrytNkGOpYB19SAUg0A3vRXPfQ2z1lOEzpm3Vf9V9seSi4OuUU71d4gAidBgMO1kr3an2PWxk3LRqmo5oOaleI3C2C%2Fkz64awq7raTKqvVoC9IkAdfjqpqzjaSkMgPNc7qEgaoJcNbJ9ohkklzm7HCBQOwrwupcQOXfD%2BpPDOTSTnihDabJhCUZyUI%2F72hdOY1nFM7wVzQ01AajQmGV&X-Amz-Signature=7b6330a31e7e959aadeee868932fff30e47a18091d07aba8575e4e44335e890a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=4b4f051b2cea2c7d&x-notion-source=api)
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

