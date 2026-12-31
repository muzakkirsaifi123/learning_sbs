# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RUY264S7%2F20261231%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261231T054315Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDYaCXVzLXdlc3QtMiJHMEUCIDZA3ijJrAbAozgLdK1k3rBTzvkfRI7Lfg9B%2F%2F7WCYG0AiEAixxoOSeW5nnQ%2FeM5vJ9faQTilu7BiHXF10i7xAyNFjgqlwQI%2Fv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDIpCXVEzgmapG33llSrrA7favvr%2BrnDXZAufUOCfZ4xEIDiCSQL%2BTON8uD34SWC4KNOLCfrVn5W%2FsVaccErejQq4CF9onhvRNSvXOAE0yQxiJiuF3d49ARB5bXQz0v92wkFMLmRz3TNerzQQKU%2F9fNdB8okDQi6ckitiuyCTiDIVoQO3CSHtlKV%2B67BtwxETthZP2j98pLmdKf3f7txzYZt3wTu4x1OP8eFuSQrDSMzSCEYAGKkImbr4OXsDj5LD%2BIXZmIuGoNKNS5XTGmcXXQPyT9qbEv8FcWvutmzMf6TcnwH%2FnBKegx3QVbqFZ7SqQlm5mQ2G4pkU3R2o3kKBDUZz7dxqJ3WpeujUDJSJnkOuQPmCEDBC7kOG4jw9hfcyEvSGL1h3HHE7b4BztY9V8ZIkt0xZx05c4AbhrJfMZQu4jc9Rn7Tol3ygnHTeE2L8IaAhBcBLMCwBrRqXF9bUCA3pWHAD7uULdxqzhfUhhH7p8RIPCC0VCwVbk7fcqrrKveSUNNarb0FoJCMbcf6TQIp4jhVpqshvC%2FZBVC36FtqejVYYcVt27TzmA1p%2B3IWClqJt2Jlc%2BotuTxKQqXNDkXNmmNTI8tF6AgVkgHcjIumYddrlz9ZyLX3dlNdkd037ppPeI1MYDN22h4sHr4wgcsLtuZ9lM8grciehMLnT19kGOpYBsDUk%2BDCzVYAtBC20J0fg%2FLCRLxpTsUeZxUca5YCY4JEMyEbBlAtfV6tEHcLoQWohQ6WmxoMM6lgSQZ9dool2ClczEA4o5ApS3wXscTm%2BpUUvzc9YkUfIZ66DZXrCQma10Ys%2FObHVk8nT2Ftn1sOTTGlhX8uhm7kJb2JuBCZkqq3zrNUtcat3hC5wQ%2BwAJmNDDUZVA20R&X-Amz-Signature=3bfb37edc0549b5deb4369777d27a285e3af1e603665b9c3fac99a16a1b519e7&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=4bffbe5cff15d8de&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RUY264S7%2F20261231%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261231T054315Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEDYaCXVzLXdlc3QtMiJHMEUCIDZA3ijJrAbAozgLdK1k3rBTzvkfRI7Lfg9B%2F%2F7WCYG0AiEAixxoOSeW5nnQ%2FeM5vJ9faQTilu7BiHXF10i7xAyNFjgqlwQI%2Fv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDIpCXVEzgmapG33llSrrA7favvr%2BrnDXZAufUOCfZ4xEIDiCSQL%2BTON8uD34SWC4KNOLCfrVn5W%2FsVaccErejQq4CF9onhvRNSvXOAE0yQxiJiuF3d49ARB5bXQz0v92wkFMLmRz3TNerzQQKU%2F9fNdB8okDQi6ckitiuyCTiDIVoQO3CSHtlKV%2B67BtwxETthZP2j98pLmdKf3f7txzYZt3wTu4x1OP8eFuSQrDSMzSCEYAGKkImbr4OXsDj5LD%2BIXZmIuGoNKNS5XTGmcXXQPyT9qbEv8FcWvutmzMf6TcnwH%2FnBKegx3QVbqFZ7SqQlm5mQ2G4pkU3R2o3kKBDUZz7dxqJ3WpeujUDJSJnkOuQPmCEDBC7kOG4jw9hfcyEvSGL1h3HHE7b4BztY9V8ZIkt0xZx05c4AbhrJfMZQu4jc9Rn7Tol3ygnHTeE2L8IaAhBcBLMCwBrRqXF9bUCA3pWHAD7uULdxqzhfUhhH7p8RIPCC0VCwVbk7fcqrrKveSUNNarb0FoJCMbcf6TQIp4jhVpqshvC%2FZBVC36FtqejVYYcVt27TzmA1p%2B3IWClqJt2Jlc%2BotuTxKQqXNDkXNmmNTI8tF6AgVkgHcjIumYddrlz9ZyLX3dlNdkd037ppPeI1MYDN22h4sHr4wgcsLtuZ9lM8grciehMLnT19kGOpYBsDUk%2BDCzVYAtBC20J0fg%2FLCRLxpTsUeZxUca5YCY4JEMyEbBlAtfV6tEHcLoQWohQ6WmxoMM6lgSQZ9dool2ClczEA4o5ApS3wXscTm%2BpUUvzc9YkUfIZ66DZXrCQma10Ys%2FObHVk8nT2Ftn1sOTTGlhX8uhm7kJb2JuBCZkqq3zrNUtcat3hC5wQ%2BwAJmNDDUZVA20R&X-Amz-Signature=2322af7799ef9aa2505a3487fd7eb0be21b3fa79997989ea2d76f87e0e232bf2&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9cd30afa05d80f0c&x-notion-source=api)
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

