# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46637IIJIXT%2F20261219%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261219T043617Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBMaCXVzLXdlc3QtMiJHMEUCICgEW7eymiRDKS48rpcvv%2B0mLCVoFwNYBmqpcMWgdv4mAiEAwfPtdwWdstmHQgpmBp3Jg3EQSWZ14dGqRSaHAIcAPNcqlwQI2%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDHflltr2HfBQ631JCCrrA%2FrI4mTR17h5RMUBmkfiNtxFtQsL8z89EJANrHdqWaRxoecQULdYWrcNRmPv07E0eKxlRq9bRqgd9TOhBn2xNhKM0nadrjBqG0hjrCzDxQPqhzUF6GEQnsGYegaMjyNedvvIUrh%2FP8HSwB4W8Ya3FhgMHkkro6bm9sHC0ouDt5T89O9oFcDiAxsWLOdrtNg1Gl864tS%2Bl2KfQvBuiUd1%2FFZxXfEDTdUYtnbehMrYmHI9oBTGj%2BwVHVgVSFHXfoJr%2FhpxRUo0sDsYGleUSqV3KwjuWSLVlBybwNsJsxzZF2FS%2BbIpy%2BdVEqJMJAalT86hzYqCnjDyHCYI%2FuFHMHeM0OIhX0guGkCaUzm%2FDvD%2Fee4Ph8mNVUR1QYzg1so9zBTQShJ2JaYIxnXYRAgVGdDo9HfAZQCjboPM2dqgwvpZQkCU%2BG%2Bu70u5MXihkzzLx5kw9c%2FNiGjjytAjqzp%2BJl9%2BzGQmZ6JzaZjqDOZjTHw57lzNTHquim%2B1IxjQsF4TJ8yp03OufOCffrx7JspXyDcJJwS%2FuffqgxokSpB7nbZxu6PC%2F%2Bclj0wto%2B6cXdD6cFePADLvEXhfAzju%2BlAyc64pCmjKSaEkAtldZc%2FwwfhiImQjKlfnZUB6J1Rj%2F1g5TcvWSp7AU1697zXxvgHSMNLYl9kGOpYBYLowq65g64tklSnZHbKRc2xb2AM8oGOfYioGc45aLJCr2hV0lMZgJFVQv7vNF1xLY8OaoG3DDeDeWUabK0PWoLqeZ%2BUHj6kgB25Qz99mm3thHupQcpP7933buFqovsv5gd4v%2FslrpmQPTYiZeMcZ6vlIh7YMDVzotFnr1gUmv1MO6Jaga6EafOOp4Hd5kME5FtaLhQSa&X-Amz-Signature=b36f02168646fd076cc6315959e9c2becdf83ea33836d5d2b6af3397d62e9932&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e4967d36a059bf1a&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46637IIJIXT%2F20261219%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261219T043617Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBMaCXVzLXdlc3QtMiJHMEUCICgEW7eymiRDKS48rpcvv%2B0mLCVoFwNYBmqpcMWgdv4mAiEAwfPtdwWdstmHQgpmBp3Jg3EQSWZ14dGqRSaHAIcAPNcqlwQI2%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDHflltr2HfBQ631JCCrrA%2FrI4mTR17h5RMUBmkfiNtxFtQsL8z89EJANrHdqWaRxoecQULdYWrcNRmPv07E0eKxlRq9bRqgd9TOhBn2xNhKM0nadrjBqG0hjrCzDxQPqhzUF6GEQnsGYegaMjyNedvvIUrh%2FP8HSwB4W8Ya3FhgMHkkro6bm9sHC0ouDt5T89O9oFcDiAxsWLOdrtNg1Gl864tS%2Bl2KfQvBuiUd1%2FFZxXfEDTdUYtnbehMrYmHI9oBTGj%2BwVHVgVSFHXfoJr%2FhpxRUo0sDsYGleUSqV3KwjuWSLVlBybwNsJsxzZF2FS%2BbIpy%2BdVEqJMJAalT86hzYqCnjDyHCYI%2FuFHMHeM0OIhX0guGkCaUzm%2FDvD%2Fee4Ph8mNVUR1QYzg1so9zBTQShJ2JaYIxnXYRAgVGdDo9HfAZQCjboPM2dqgwvpZQkCU%2BG%2Bu70u5MXihkzzLx5kw9c%2FNiGjjytAjqzp%2BJl9%2BzGQmZ6JzaZjqDOZjTHw57lzNTHquim%2B1IxjQsF4TJ8yp03OufOCffrx7JspXyDcJJwS%2FuffqgxokSpB7nbZxu6PC%2F%2Bclj0wto%2B6cXdD6cFePADLvEXhfAzju%2BlAyc64pCmjKSaEkAtldZc%2FwwfhiImQjKlfnZUB6J1Rj%2F1g5TcvWSp7AU1697zXxvgHSMNLYl9kGOpYBYLowq65g64tklSnZHbKRc2xb2AM8oGOfYioGc45aLJCr2hV0lMZgJFVQv7vNF1xLY8OaoG3DDeDeWUabK0PWoLqeZ%2BUHj6kgB25Qz99mm3thHupQcpP7933buFqovsv5gd4v%2FslrpmQPTYiZeMcZ6vlIh7YMDVzotFnr1gUmv1MO6Jaga6EafOOp4Hd5kME5FtaLhQSa&X-Amz-Signature=d77604da7a282cea6a6c45255b048de6ffcdc883897f15cc8c7590c551e76d10&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=ade3dddac226e1ea&x-notion-source=api)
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

