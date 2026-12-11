# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666RIDD2W4%2F20261211%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261211T053549Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFEaCXVzLXdlc3QtMiJHMEUCIQC72GM1m1OlnWdIVgiZdwS0SjJL9LHWp7BO0PcpE%2BGv%2BgIgJomG6qBukAWf7YJqCCb8YLyXwFgS0drmjqVCpsZg8xwq%2FwMIGhAAGgw2Mzc0MjMxODM4MDUiDHib54r7VatECFucYSrcAxdVutZgr0OuBircEsqMMCB%2FbF59bpv4bVugq8wyNR1vHehtm01XPJeHuLuDcjdYhO9Y6eV7wyAuTlIRoUp%2FMl7OQ5WLLS5kbz7GxgktpN%2F21L40LE9A2F4Ooz5QC1OuJc5PjEjB95jas%2BOsVHPe6zdjI4Oji3Z79Bdsgv8NgvKu8lmbDgA4KPJXHshKivnao6LYSs5kDmRNNRfNjGbq5PEUtgl%2FLiNhT3VR3BsNfdfeCJHld0SfoKDa5yB5SenuUaqMPhkWIIgQ0IKB9eUevZzDcq%2FkIe5MBinE5gUqYD05Tauq5FKMVeugBOTnwo2sH3Pqbh4ZrfrRMWoiy3XRskZkImLuopp2seLsFxV3LSiA%2BxEJHzvqOftwKMMMP%2FrY93jemlH9PXhp5CPiNj%2BN6tEMXW8dbGjJMslwMxcwS3PnoRiJCegTQQVBZbQyNiQfFWULknvUMaYXrizuoxzNfXDQ4mTiXHJyX8A8s8xjTfPOFcm6HogA9JJiUpo6nnt8C4gO%2Bs0NBtcVqifByOi017wEL8OUFJnFRlaGTqZybfI5apIJaBEDhRlzx3ux0MgD84HmulQIwAzv5X7emsMwfS52JVm60ZG3NNJqnQw3%2BATtav3FagmtQPvkJAHUMPKU7dgGOqUBP%2FjZ8ijPlKexzzGRDLMAZbV67Pfopmyj0kawGWg3qGDo4FGRNT3J%2FdAbwPUwirgWKdUN1%2BO3TbZOCmJtsedZuUuslCveTM2PmCDu3P6cKYtEdkJ4EKyUQJufkFfPGdDZCUH7jQam3j3X3LcYLlclsdhhjKED8GPRV%2BhhrRDJ6z5FkfttjGGgwUjB6kz0uHw9q%2B934rPT5xzWWzL2%2F0sf5v1HqzmN&X-Amz-Signature=3376645e7ab9b5c6cef5cbb6ae92382f40d2f057569789ba79d72b2691a98c72&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666RIDD2W4%2F20261211%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261211T053549Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFEaCXVzLXdlc3QtMiJHMEUCIQC72GM1m1OlnWdIVgiZdwS0SjJL9LHWp7BO0PcpE%2BGv%2BgIgJomG6qBukAWf7YJqCCb8YLyXwFgS0drmjqVCpsZg8xwq%2FwMIGhAAGgw2Mzc0MjMxODM4MDUiDHib54r7VatECFucYSrcAxdVutZgr0OuBircEsqMMCB%2FbF59bpv4bVugq8wyNR1vHehtm01XPJeHuLuDcjdYhO9Y6eV7wyAuTlIRoUp%2FMl7OQ5WLLS5kbz7GxgktpN%2F21L40LE9A2F4Ooz5QC1OuJc5PjEjB95jas%2BOsVHPe6zdjI4Oji3Z79Bdsgv8NgvKu8lmbDgA4KPJXHshKivnao6LYSs5kDmRNNRfNjGbq5PEUtgl%2FLiNhT3VR3BsNfdfeCJHld0SfoKDa5yB5SenuUaqMPhkWIIgQ0IKB9eUevZzDcq%2FkIe5MBinE5gUqYD05Tauq5FKMVeugBOTnwo2sH3Pqbh4ZrfrRMWoiy3XRskZkImLuopp2seLsFxV3LSiA%2BxEJHzvqOftwKMMMP%2FrY93jemlH9PXhp5CPiNj%2BN6tEMXW8dbGjJMslwMxcwS3PnoRiJCegTQQVBZbQyNiQfFWULknvUMaYXrizuoxzNfXDQ4mTiXHJyX8A8s8xjTfPOFcm6HogA9JJiUpo6nnt8C4gO%2Bs0NBtcVqifByOi017wEL8OUFJnFRlaGTqZybfI5apIJaBEDhRlzx3ux0MgD84HmulQIwAzv5X7emsMwfS52JVm60ZG3NNJqnQw3%2BATtav3FagmtQPvkJAHUMPKU7dgGOqUBP%2FjZ8ijPlKexzzGRDLMAZbV67Pfopmyj0kawGWg3qGDo4FGRNT3J%2FdAbwPUwirgWKdUN1%2BO3TbZOCmJtsedZuUuslCveTM2PmCDu3P6cKYtEdkJ4EKyUQJufkFfPGdDZCUH7jQam3j3X3LcYLlclsdhhjKED8GPRV%2BhhrRDJ6z5FkfttjGGgwUjB6kz0uHw9q%2B934rPT5xzWWzL2%2F0sf5v1HqzmN&X-Amz-Signature=beeb493285dafe8072239e21bd4130fc42bda1b079e3f2463415bc6f159ad577&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

