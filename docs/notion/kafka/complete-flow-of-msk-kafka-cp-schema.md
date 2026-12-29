# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZKEPGSF6%2F20261229%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261229T063554Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEAUaCXVzLXdlc3QtMiJGMEQCIFnvLUKrKqDbaEl66TsrlQJb97ZUGFSW9MMeb3TnAfx3AiBXbcuzDvPgc3DR7k7hlB2A9oMlh84vJ44iBI3rzxXZUiqXBAjO%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMw9nJM7OvFy4fGvFoKusDhhlkd9raCbVgLBI6WMu1%2B9hX9iVHTqUJO4quOgThiioxJICD4JXSaweSXIA8T53dLPfUyhyF%2BtzdevRF6HyFwCwW1rMJNntmCxisxFpkWojmFJy3kibBFmxq2kaxpQKVx%2B9pSi21Bw7ddcoojLOw9bM%2FETdeJscvZWZafNsyVKkdmq8NBn0sz2dO8sLRAgTEBVPGktWK4zBC2xvKuvJTqTMlG15eE2rNBAO75h%2B3hkv1gYHlE8aiSgTAx9NaizJGiLvU5Xm5lxSfBrm%2FP9aIeO5VOTUI8vM7LDSgLLEvCS%2BrEQmOkv8dXprTA8fi98AO2rlGYC8itYEavXR8I%2BCHl0op2SU0bjZ5xENI9hrgPghzoX722DIVN8KdeytNjIrZMBgSq6%2F5DU0XMGctIkuREsm8jyb5CN%2BcQEDHmoH73G%2Fzvbxpz1ZxHEz0g7fvqCeX4H0rHmep9BFD0Ki0DKC%2FwhxqygdU%2FRJIM%2FVZK5jYVwiPMmHq3Ie2SkIVKCtqEiiRq2ZLDHztmhuZNes1owKR8a%2BZof3LAMWSfXgNvws1a4MD3hsPxNWAzxfxloNVVzeo1niKlHuWbV%2ByH74Xrh38dBwyHB%2Bc%2FiTZEE4rfSPE9GdwME1mmmgKsuakrrUrvyo3ve2hRKQK7ke2n4wwioPN2QY6lwFUIdCMvonrOOQkxAwrNAJevD8H2Eh4b%2BLn01bNtGVCmknANO7KuFnKSnixSXGGjHvwC86WSHraZ4LMFxcqitW60VBTZMBNTci8qmrNMqyrt8y1ukgs3tj1RInUOFQt4vlS%2B1WsMfI%2BjOwRTVpnhk%2B8Ku0zGfIgmKW%2F225tkygd6QhnA%2B%2F9nPeA%2Bpao3NSSyQDlx%2BQ3b5NU&X-Amz-Signature=5b0681746aa9ebf6034c66e94eff5b7cf44f72c508320452aa41436d9bab87f1&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=195d41a106bee21e&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZKEPGSF6%2F20261229%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261229T063554Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEAUaCXVzLXdlc3QtMiJGMEQCIFnvLUKrKqDbaEl66TsrlQJb97ZUGFSW9MMeb3TnAfx3AiBXbcuzDvPgc3DR7k7hlB2A9oMlh84vJ44iBI3rzxXZUiqXBAjO%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMw9nJM7OvFy4fGvFoKusDhhlkd9raCbVgLBI6WMu1%2B9hX9iVHTqUJO4quOgThiioxJICD4JXSaweSXIA8T53dLPfUyhyF%2BtzdevRF6HyFwCwW1rMJNntmCxisxFpkWojmFJy3kibBFmxq2kaxpQKVx%2B9pSi21Bw7ddcoojLOw9bM%2FETdeJscvZWZafNsyVKkdmq8NBn0sz2dO8sLRAgTEBVPGktWK4zBC2xvKuvJTqTMlG15eE2rNBAO75h%2B3hkv1gYHlE8aiSgTAx9NaizJGiLvU5Xm5lxSfBrm%2FP9aIeO5VOTUI8vM7LDSgLLEvCS%2BrEQmOkv8dXprTA8fi98AO2rlGYC8itYEavXR8I%2BCHl0op2SU0bjZ5xENI9hrgPghzoX722DIVN8KdeytNjIrZMBgSq6%2F5DU0XMGctIkuREsm8jyb5CN%2BcQEDHmoH73G%2Fzvbxpz1ZxHEz0g7fvqCeX4H0rHmep9BFD0Ki0DKC%2FwhxqygdU%2FRJIM%2FVZK5jYVwiPMmHq3Ie2SkIVKCtqEiiRq2ZLDHztmhuZNes1owKR8a%2BZof3LAMWSfXgNvws1a4MD3hsPxNWAzxfxloNVVzeo1niKlHuWbV%2ByH74Xrh38dBwyHB%2Bc%2FiTZEE4rfSPE9GdwME1mmmgKsuakrrUrvyo3ve2hRKQK7ke2n4wwioPN2QY6lwFUIdCMvonrOOQkxAwrNAJevD8H2Eh4b%2BLn01bNtGVCmknANO7KuFnKSnixSXGGjHvwC86WSHraZ4LMFxcqitW60VBTZMBNTci8qmrNMqyrt8y1ukgs3tj1RInUOFQt4vlS%2B1WsMfI%2BjOwRTVpnhk%2B8Ku0zGfIgmKW%2F225tkygd6QhnA%2B%2F9nPeA%2Bpao3NSSyQDlx%2BQ3b5NU&X-Amz-Signature=dbeafb2f07812b1b93fdf72e04c6c9531eb93dda9d1afc5252e16676aa987c57&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=3c175271fe4f78d3&x-notion-source=api)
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

