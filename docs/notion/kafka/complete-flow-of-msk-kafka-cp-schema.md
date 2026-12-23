# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466THD2H4HX%2F20261223%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261223T132536Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHwaCXVzLXdlc3QtMiJGMEQCIDaU5CHxKwEDOa6IuLKkt6RE4joQC6832IoWpSWbtdE4AiADVcZpDcj12cZ2CibDZVt2uN3n4ENVyth33nwn0FmH0SqOBAhEEAAaDDYzNzQyMzE4MzgwNSIMbyMWwwb9Ar6QAm0xKusDFar4vaebrr0fjUV2gH13xa6BVvhgBz0XCiCR5ApIAs%2BlgYWhcIkaL5SPfcJMBla8WYYcr987nTLql2OLxYDTxJdYh9KWxMK5Z0BqYPUjKgAY0VNEOWN2mqeTpK4I1X23plzRlBwLal2TioNV8EqkAqkQ5lLuRTHF1923nTO4ImsQ1mMjZG9aROESD1dlvpV6Pj%2B06LPOF91lzDn9eQKPRI6I0Idq0B6aaVAZmYdn2UNmYrxWmEut9zUbeiHktiUfXP5hRFvQiaQug93NarR5BEd3Ij861lteSFj%2F9kCaa0QEOWkWR5MKXqKmldtW7ayglnC9trCAAgfqRzX%2BLsYHEhbRDwmjWKFhhgH8FlZvzjQunM%2FfjnAj%2FSSLzg4gN5Vj4W%2BgMgxdXDag5888pwr6jp0MFAdAZTAyx9kprRnl5wcun37QHRYOYk51bj2EUmAtr1kvZaf0uoZ9dGL7E2WC%2BAmycHsHKgu1Jfmv%2BPyXY6QVdQLwouCVEVnnNHHYUgxC4oFWvUbsnCi3UC76pbZCjVt2cPl802ewdnH659LPDmjROqf%2FRocrDUqBmdnhfTvkm%2FSazPSFaOZLgOc%2FJIXsq1H4Tu%2BO4P2QOREe99onG0pObcCYrToWbvcnYvpy8u0aLUO76zar84y5QP4w%2FPCu2QY6lwGnGcm7ZwIx%2FGI%2BndkfJxPDSh1nlyx8bRXwL1UJcpy%2B0OCWDd%2FHVNhPNBKtKngpBp0G2Umume40hRD7k%2BPo4Mcp73zR2BV0JGr61iBo8Dzt9w6amKPQDWmGTccCx3keQT2ER%2Fg2rhV%2F14fKbQnmY3Dbk7%2BQN10awGuqa%2BD6hnOEgAbh78uEr%2F%2BGcVtCQTsH3Hd7eZxosewq&X-Amz-Signature=b3e7b80b8c89409694bc50858bf5d5dfaa1b3754fce79f337b563fd1f143f5a1&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=46e6aa79c753f524&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466THD2H4HX%2F20261223%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261223T132536Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHwaCXVzLXdlc3QtMiJGMEQCIDaU5CHxKwEDOa6IuLKkt6RE4joQC6832IoWpSWbtdE4AiADVcZpDcj12cZ2CibDZVt2uN3n4ENVyth33nwn0FmH0SqOBAhEEAAaDDYzNzQyMzE4MzgwNSIMbyMWwwb9Ar6QAm0xKusDFar4vaebrr0fjUV2gH13xa6BVvhgBz0XCiCR5ApIAs%2BlgYWhcIkaL5SPfcJMBla8WYYcr987nTLql2OLxYDTxJdYh9KWxMK5Z0BqYPUjKgAY0VNEOWN2mqeTpK4I1X23plzRlBwLal2TioNV8EqkAqkQ5lLuRTHF1923nTO4ImsQ1mMjZG9aROESD1dlvpV6Pj%2B06LPOF91lzDn9eQKPRI6I0Idq0B6aaVAZmYdn2UNmYrxWmEut9zUbeiHktiUfXP5hRFvQiaQug93NarR5BEd3Ij861lteSFj%2F9kCaa0QEOWkWR5MKXqKmldtW7ayglnC9trCAAgfqRzX%2BLsYHEhbRDwmjWKFhhgH8FlZvzjQunM%2FfjnAj%2FSSLzg4gN5Vj4W%2BgMgxdXDag5888pwr6jp0MFAdAZTAyx9kprRnl5wcun37QHRYOYk51bj2EUmAtr1kvZaf0uoZ9dGL7E2WC%2BAmycHsHKgu1Jfmv%2BPyXY6QVdQLwouCVEVnnNHHYUgxC4oFWvUbsnCi3UC76pbZCjVt2cPl802ewdnH659LPDmjROqf%2FRocrDUqBmdnhfTvkm%2FSazPSFaOZLgOc%2FJIXsq1H4Tu%2BO4P2QOREe99onG0pObcCYrToWbvcnYvpy8u0aLUO76zar84y5QP4w%2FPCu2QY6lwGnGcm7ZwIx%2FGI%2BndkfJxPDSh1nlyx8bRXwL1UJcpy%2B0OCWDd%2FHVNhPNBKtKngpBp0G2Umume40hRD7k%2BPo4Mcp73zR2BV0JGr61iBo8Dzt9w6amKPQDWmGTccCx3keQT2ER%2Fg2rhV%2F14fKbQnmY3Dbk7%2BQN10awGuqa%2BD6hnOEgAbh78uEr%2F%2BGcVtCQTsH3Hd7eZxosewq&X-Amz-Signature=da322b0cfa32aea33c2673f185262f9ed63ed9a71a4db9574390a624df404de8&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=d9dfb164e1cb12f6&x-notion-source=api)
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

