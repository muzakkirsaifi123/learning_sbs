# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WIG26MBL%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T151452Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEG4aCXVzLXdlc3QtMiJHMEUCIHGnv9wa7VlYWpoU0w1bbtwkSuX3iAUqt6gBBapUV95ZAiEA5DVjqF4iHXPpWF52sLCZB0YuDbyEc6G16Wac%2F1EJFtEq%2FwMINhAAGgw2Mzc0MjMxODM4MDUiDCbmexbnw%2Bq96gF1FSrcA46C2sU6iL5PhdAoZCwjT%2BxacukIh95HixsI0Od%2BDZZ8dXH8W5ItHBNYAHjyFOM%2FNul6%2FjyXiJhsksARVXHBK4jPTYARTc5c2PELvwuqk2Zq9f%2BgTGbg8HhHp%2FOFTfKjdCzqh%2BO85kX%2B6i8jDhXtqhTYlaBYdA%2BuwNWrIok2LnYjbDPrDjee2tJjgMvalufoMdeBFKnIgCLPGQScNeIvBdtDED3dbDb4n0GpHo7TTbONxokoFfasyXYR959YDvVUyq33io8kPKWptMrwc8%2BfGU122YHh4%2FfInk0FzW066ZeA7Hrl39RJcRxMAuakBG5Fiw%2FF97EDlJ5WQnEhil7SFvm0R6rGtYVM2jjOm%2BAzHH%2B1WZfWKr7z1xvhygtDUyUsWwNqIA3pLQo9%2Fw18l90Gq975NrI7sPV3Ydh24xP%2FbdNj68U7si2u%2FNeCzUWfYJaHxD4rhctfgNhforMd3UVNLv5dPem%2B2cABTm8AoRUxmSR2wx7enhN2as7dDYYPSEN0ivYzt5bPxE7vyewFNZ8xbfBNMEuC%2B2vQ2PlMql3Hh8TpZYRYgoI9frWKf2sFZaIc8zNMs8%2Fi5FaKdhFVH9mz2%2FzHTPrKwm9UV%2F9WRUXwANDqeOosylHwHl9Dl9XYMJeUu9gGOqUBcPDNg5WyjN8UCP6A08kAkFJKCxv19iugOI5p7XiAgmzwRV2jy8VMt3n0Wz4dH50YJtGLewAj2p28xp%2Fib%2FFk9oxd%2FcBzLPdL2dpB0PrSBe3tWZxt%2FDGQ%2BOSEAMdqiBhWYhYhUa1u%2B8GoNO1gzEuqi%2BP4VgQ70V7eELiUOy%2FzMNpw5aDV97NIOW1pBv65T0nvFwvioGcwejgp49oqR4pP4noMwsOx&X-Amz-Signature=7645f6d720bdea132eda52dc0b82de0ca020c17e60b03ae73e2a042cccf7e85b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466WIG26MBL%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T151452Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEG4aCXVzLXdlc3QtMiJHMEUCIHGnv9wa7VlYWpoU0w1bbtwkSuX3iAUqt6gBBapUV95ZAiEA5DVjqF4iHXPpWF52sLCZB0YuDbyEc6G16Wac%2F1EJFtEq%2FwMINhAAGgw2Mzc0MjMxODM4MDUiDCbmexbnw%2Bq96gF1FSrcA46C2sU6iL5PhdAoZCwjT%2BxacukIh95HixsI0Od%2BDZZ8dXH8W5ItHBNYAHjyFOM%2FNul6%2FjyXiJhsksARVXHBK4jPTYARTc5c2PELvwuqk2Zq9f%2BgTGbg8HhHp%2FOFTfKjdCzqh%2BO85kX%2B6i8jDhXtqhTYlaBYdA%2BuwNWrIok2LnYjbDPrDjee2tJjgMvalufoMdeBFKnIgCLPGQScNeIvBdtDED3dbDb4n0GpHo7TTbONxokoFfasyXYR959YDvVUyq33io8kPKWptMrwc8%2BfGU122YHh4%2FfInk0FzW066ZeA7Hrl39RJcRxMAuakBG5Fiw%2FF97EDlJ5WQnEhil7SFvm0R6rGtYVM2jjOm%2BAzHH%2B1WZfWKr7z1xvhygtDUyUsWwNqIA3pLQo9%2Fw18l90Gq975NrI7sPV3Ydh24xP%2FbdNj68U7si2u%2FNeCzUWfYJaHxD4rhctfgNhforMd3UVNLv5dPem%2B2cABTm8AoRUxmSR2wx7enhN2as7dDYYPSEN0ivYzt5bPxE7vyewFNZ8xbfBNMEuC%2B2vQ2PlMql3Hh8TpZYRYgoI9frWKf2sFZaIc8zNMs8%2Fi5FaKdhFVH9mz2%2FzHTPrKwm9UV%2F9WRUXwANDqeOosylHwHl9Dl9XYMJeUu9gGOqUBcPDNg5WyjN8UCP6A08kAkFJKCxv19iugOI5p7XiAgmzwRV2jy8VMt3n0Wz4dH50YJtGLewAj2p28xp%2Fib%2FFk9oxd%2FcBzLPdL2dpB0PrSBe3tWZxt%2FDGQ%2BOSEAMdqiBhWYhYhUa1u%2B8GoNO1gzEuqi%2BP4VgQ70V7eELiUOy%2FzMNpw5aDV97NIOW1pBv65T0nvFwvioGcwejgp49oqR4pP4noMwsOx&X-Amz-Signature=706e0d9352dfd7096904c0cc1d8eb8023c3f2027126583bfa578facd78855f93&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

