# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666CLCLVNT%2F20261227%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261227T193029Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEN%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIBt8rZ6xUqsttHZxZf%2FfGDWkNlYOKfDaEkRR2Ima21VdAiBg4TnilXJ5oUllZcRKjqMPPdZiio9%2BJKsvRwqFJTFSgCqXBAin%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMi%2FyRq2SX1ggIwvJTKusDOQLAa59C%2Fu%2FShvSoNI0Eh5QhSJvPkkS1idRUuUISud5jUbPVd9PMc9kny78rCDOQmfioWXMjHlWkO2iJNpGGtAIX5Lzv6C1Jcx5L2VjrTDDIbJ8MJDd1j261Q1QDmwdAFEiVMH4rQKnuDI6L8hDnz21avSNmN2eyZWn1PgKZhDwS3nG4Un%2F%2FAjbuF249H68k6OzCTlrUwg9VhbVh36iGQhGp%2BgGQ%2BlUMA6a61S6zQGevkIhqTcQT%2Fa6QuGhcTXBKOO79RD1LeRPKZZ2M6jA%2FGf8FMi8XRL99idpwlT75uZxosbkpqBwFroKcuxlGEqOiE3GneSluH%2B5fPvpL6iBVEiCV%2FGB6W798wjY%2B8iWxiMx67ki%2FBBAYCrGGgllrV8azGXPH5CsL8hTk1kc9M%2B3Ri4lR%2BDDEtp0tcWWx30SCh29F%2B31MQ01FENMAFne6%2FggnAp%2FjV4z0Zv0Kb9%2FBl7%2BB9RmornXHn5Vc9yIaI8%2BsJctepVBUt7MdrpTZZ9E1Wym7RCV24CJmjGfGJNgBh2I%2BzLW7Ipsx7t9T3to2y9VNrzehhWiIpYUALZNbBFFtHyUdi4c5ED0SLWGmGzPgjc83zHQriYuuSkHao28gwlYttRaFbooZ1U1QU4wXVqw3KAKrf3LzGlnGW3tbwiAwv73E2QY6lwGQOZH11s8znPxQNxvLXIyUsQHzlQsKJz80QFy4voSE6q4wj%2B5a2nz2Q7CeXDClSfCXMaHr9QIzQjJWGKZFLpqvu6rFev5aozenU66jiPyvdl%2BIULmaK7cXbQzHWHVDLdzMTTG4sVcoX5gfQej%2BDKGI4xOj9V0nB7fGgCxvE83MfWmjj%2FGl4xI27%2BVPz7OyhdJ2EOY1D95Y&X-Amz-Signature=a8d37e16e42c7363ff420ec667e2adc3685d37afbcbdcaa0b50dd955c36be574&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e9cd289a6105fa8b&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666CLCLVNT%2F20261227%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261227T193029Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEN%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIBt8rZ6xUqsttHZxZf%2FfGDWkNlYOKfDaEkRR2Ima21VdAiBg4TnilXJ5oUllZcRKjqMPPdZiio9%2BJKsvRwqFJTFSgCqXBAin%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMi%2FyRq2SX1ggIwvJTKusDOQLAa59C%2Fu%2FShvSoNI0Eh5QhSJvPkkS1idRUuUISud5jUbPVd9PMc9kny78rCDOQmfioWXMjHlWkO2iJNpGGtAIX5Lzv6C1Jcx5L2VjrTDDIbJ8MJDd1j261Q1QDmwdAFEiVMH4rQKnuDI6L8hDnz21avSNmN2eyZWn1PgKZhDwS3nG4Un%2F%2FAjbuF249H68k6OzCTlrUwg9VhbVh36iGQhGp%2BgGQ%2BlUMA6a61S6zQGevkIhqTcQT%2Fa6QuGhcTXBKOO79RD1LeRPKZZ2M6jA%2FGf8FMi8XRL99idpwlT75uZxosbkpqBwFroKcuxlGEqOiE3GneSluH%2B5fPvpL6iBVEiCV%2FGB6W798wjY%2B8iWxiMx67ki%2FBBAYCrGGgllrV8azGXPH5CsL8hTk1kc9M%2B3Ri4lR%2BDDEtp0tcWWx30SCh29F%2B31MQ01FENMAFne6%2FggnAp%2FjV4z0Zv0Kb9%2FBl7%2BB9RmornXHn5Vc9yIaI8%2BsJctepVBUt7MdrpTZZ9E1Wym7RCV24CJmjGfGJNgBh2I%2BzLW7Ipsx7t9T3to2y9VNrzehhWiIpYUALZNbBFFtHyUdi4c5ED0SLWGmGzPgjc83zHQriYuuSkHao28gwlYttRaFbooZ1U1QU4wXVqw3KAKrf3LzGlnGW3tbwiAwv73E2QY6lwGQOZH11s8znPxQNxvLXIyUsQHzlQsKJz80QFy4voSE6q4wj%2B5a2nz2Q7CeXDClSfCXMaHr9QIzQjJWGKZFLpqvu6rFev5aozenU66jiPyvdl%2BIULmaK7cXbQzHWHVDLdzMTTG4sVcoX5gfQej%2BDKGI4xOj9V0nB7fGgCxvE83MfWmjj%2FGl4xI27%2BVPz7OyhdJ2EOY1D95Y&X-Amz-Signature=472684d0f2133bef319c3c1a95d34bed85f0fd3d72b55a3915df9c22bc644bda&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=bd1b8b3c16a31992&x-notion-source=api)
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

