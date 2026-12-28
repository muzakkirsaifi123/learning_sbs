# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZSWCQNXN%2F20261228%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261228T004724Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOT%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCpT1T3hqyOqPG3i%2FuMW637ABA4D3GlC6Z7DwwyI7vscgIgZz1GkLJsSlKNeC7qd1U0gRowekP9DRrME%2BBVWlKrCpoqlwQIrP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDOy41jMcrhzjyGsRZirrA845vRMO8w8lAZ11v8sLTWzBz6bFQKFnYnRLckLNiG%2B4F%2BjlxwaCVxg%2FSYz7ftMEkBtBGjNa03gy8EKVowWMiWz3pI0Hf84RgQ5CXNVEzAcwcXBNxBKx4ClUj3lOc6g8q0GE0ITLKizRN8HdcgnBbqmfvW0865xhYtraeopA4SGttPtsY%2Bx%2F6mVKe1OVwFdzgE9HnCSzF43Wkq5rU3iFIiSzeYj6RWq%2BouEcMGKQX8JBpU9oHjuPaERnLx0G5jvZ1kHmcwfbWdmr9RdPboEmfoIjQEEbD7LesBRY%2BYpyA0uOs6B%2Bbme4pzLO1uWYj2hgmYPwACHP2SWUuFnAkvK1ae1TW5JeoN8QHMB9qRPg1bQ2M7YHFVCyMQjrWoJdIqIbmLIFS55sH1T1%2BsITen%2B4zQTaW7eB%2FC1IS2fFsyv0IWSOAGm9AJ5i2%2FVmOzjzX5H2JUCTr4OLxgsJYDQ3%2BWAbPsT%2FNY%2Bue7z942qWLrVvij60xC8ojhQTssYXd2Hb8Hhe2vqTXUQ%2BAOBO0BzfMlL4lruZOQsShd6p6HkA8B0vDfX75Um8opuq%2BeF%2FBremUW4mPK2Mb3EeVTHUYxPd2SgmPaoW98YyyL%2Bj5QMpJwRIj9vBVzJ3g0KVeL8WEHA1ujX19884LRl%2BlbZgO2CPMNrMxdkGOpYBhmY%2FeAbQcqQr%2BXCIT7IGdqkZQZJlvoAYjZ8ByHjsB%2FR2ZBjpVHHalWMyBmEiHQpGQlDxKv4MHxeOLAcVNt%2B29ODHQZo6lpRWDCIoBQGrA6UQ68w5Dl0W5AjFk1CmrPKQLStZ%2Fwz1Ax6wpy21gi1V6mBd1hNH%2BH4jDV5SGll0HO9ZG2e1rsp%2BxQdNV2gvgyKu1Vbm1N1M&X-Amz-Signature=b0049c0ef247b80b80522f79d2d8873059e556a30b745fc6de069ad07bef6b3a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=b2fc5bc4bb8b8f6d&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZSWCQNXN%2F20261228%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261228T004724Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOT%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCpT1T3hqyOqPG3i%2FuMW637ABA4D3GlC6Z7DwwyI7vscgIgZz1GkLJsSlKNeC7qd1U0gRowekP9DRrME%2BBVWlKrCpoqlwQIrP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDOy41jMcrhzjyGsRZirrA845vRMO8w8lAZ11v8sLTWzBz6bFQKFnYnRLckLNiG%2B4F%2BjlxwaCVxg%2FSYz7ftMEkBtBGjNa03gy8EKVowWMiWz3pI0Hf84RgQ5CXNVEzAcwcXBNxBKx4ClUj3lOc6g8q0GE0ITLKizRN8HdcgnBbqmfvW0865xhYtraeopA4SGttPtsY%2Bx%2F6mVKe1OVwFdzgE9HnCSzF43Wkq5rU3iFIiSzeYj6RWq%2BouEcMGKQX8JBpU9oHjuPaERnLx0G5jvZ1kHmcwfbWdmr9RdPboEmfoIjQEEbD7LesBRY%2BYpyA0uOs6B%2Bbme4pzLO1uWYj2hgmYPwACHP2SWUuFnAkvK1ae1TW5JeoN8QHMB9qRPg1bQ2M7YHFVCyMQjrWoJdIqIbmLIFS55sH1T1%2BsITen%2B4zQTaW7eB%2FC1IS2fFsyv0IWSOAGm9AJ5i2%2FVmOzjzX5H2JUCTr4OLxgsJYDQ3%2BWAbPsT%2FNY%2Bue7z942qWLrVvij60xC8ojhQTssYXd2Hb8Hhe2vqTXUQ%2BAOBO0BzfMlL4lruZOQsShd6p6HkA8B0vDfX75Um8opuq%2BeF%2FBremUW4mPK2Mb3EeVTHUYxPd2SgmPaoW98YyyL%2Bj5QMpJwRIj9vBVzJ3g0KVeL8WEHA1ujX19884LRl%2BlbZgO2CPMNrMxdkGOpYBhmY%2FeAbQcqQr%2BXCIT7IGdqkZQZJlvoAYjZ8ByHjsB%2FR2ZBjpVHHalWMyBmEiHQpGQlDxKv4MHxeOLAcVNt%2B29ODHQZo6lpRWDCIoBQGrA6UQ68w5Dl0W5AjFk1CmrPKQLStZ%2Fwz1Ax6wpy21gi1V6mBd1hNH%2BH4jDV5SGll0HO9ZG2e1rsp%2BxQdNV2gvgyKu1Vbm1N1M&X-Amz-Signature=988607cbcc96665822b4b78ff7a28bb5be76773e55bde1c4d13bae19f26abd6a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=6e0aff028d75d3d7&x-notion-source=api)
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

