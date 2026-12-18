# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VUPPMZSD%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T001915Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQCCSwb0mDXF%2B9k4WV6GICR%2BSivdV70f2bx0LZKD7sngvQIhAPVbL5abbYGv5CK%2F7BkkZTJ9yI5gGfSFKSM2rVWqI5BFKogECMD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1Igx7Q%2BJAvrNl7qpiS9Aq3ANNEglfkUsM1H7w7qsGKovhI3eAN%2FhZNM6mE3kMU2j18haOexh2wVNc4qPquVVZoqyOTCnSblrktGVSu6QIRjbahzm%2FJrIAUGXUXhJbTq4Onkmw1kiOnLlvS7lrcLXC%2Ft%2FmB5yASJtAOpBb8%2FepJmoy80YzhlT74F5tauDzyh3QWcTntoFml%2B86TVyFXC5llH6dBfYbUIiWJ%2FTUBsdQ5ZdRxcELzAGr01h8PZv9SF%2FSWMdcLsS9H25VTz8H7ZU%2B7g%2Bbrl9pe56ySPjGPyv6iD75usOE1ontlF9Zbun2%2BS6GbkEjIHbmiR8NcIJKA6XbaEPKS3YtDV4UkiNU0SQTnvuWicQxJFInWFZRCdPF%2B8gLjEsL5Qo4Ybn9FJlMzuRCwu4IJ7eMcNhxlWArjg21K4L1bZRTHadchpyqhOcybTvxSjiBuQYclM2kfkT54HOOcJ4k97VL1ll7NEAmmg95fbOxTjvl44dZluy5c3c2e4FtoeqrIYyKw8i0agC3Lo22ufLir4LUUSmPAkIUnpaDxFt76iGaDowKgSkUmk8JSXBHGKkwNFnFQiH%2BDu5nFyvvBYL4pNzZRTFMnMh0cMccZTs0LOzKTsGtqMpuYd0QwQul%2FZi2OFeH3WfZaoQbRTD23JHZBjqkAQzGBwzMWWmLQgXmNFZHi1h8Oa0o1GRTiLbyXnxUUOvAiO90xJWQYX%2BudIiW6XbP8Dl2rzUsYUK1%2BiUs%2FtD4HeVy%2FB3hj6s5jTUXzpgycprXEQ%2BuFD%2FL5UNdHUqLdTpMmWgmNwW1osBq2sJOxOp5Th3rlyGWS1alJ8kkFOhvgSFyEmjJlKb2cLse7YH8SbrEB2sTZyaXWNenm%2FJp23mEuARJtwpO&X-Amz-Signature=deaa1e2df2d283856287774eef998e36a22d54a04f7af27d4bbe723b19f50574&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=7610a320a29f31f2&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VUPPMZSD%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T001915Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQCCSwb0mDXF%2B9k4WV6GICR%2BSivdV70f2bx0LZKD7sngvQIhAPVbL5abbYGv5CK%2F7BkkZTJ9yI5gGfSFKSM2rVWqI5BFKogECMD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1Igx7Q%2BJAvrNl7qpiS9Aq3ANNEglfkUsM1H7w7qsGKovhI3eAN%2FhZNM6mE3kMU2j18haOexh2wVNc4qPquVVZoqyOTCnSblrktGVSu6QIRjbahzm%2FJrIAUGXUXhJbTq4Onkmw1kiOnLlvS7lrcLXC%2Ft%2FmB5yASJtAOpBb8%2FepJmoy80YzhlT74F5tauDzyh3QWcTntoFml%2B86TVyFXC5llH6dBfYbUIiWJ%2FTUBsdQ5ZdRxcELzAGr01h8PZv9SF%2FSWMdcLsS9H25VTz8H7ZU%2B7g%2Bbrl9pe56ySPjGPyv6iD75usOE1ontlF9Zbun2%2BS6GbkEjIHbmiR8NcIJKA6XbaEPKS3YtDV4UkiNU0SQTnvuWicQxJFInWFZRCdPF%2B8gLjEsL5Qo4Ybn9FJlMzuRCwu4IJ7eMcNhxlWArjg21K4L1bZRTHadchpyqhOcybTvxSjiBuQYclM2kfkT54HOOcJ4k97VL1ll7NEAmmg95fbOxTjvl44dZluy5c3c2e4FtoeqrIYyKw8i0agC3Lo22ufLir4LUUSmPAkIUnpaDxFt76iGaDowKgSkUmk8JSXBHGKkwNFnFQiH%2BDu5nFyvvBYL4pNzZRTFMnMh0cMccZTs0LOzKTsGtqMpuYd0QwQul%2FZi2OFeH3WfZaoQbRTD23JHZBjqkAQzGBwzMWWmLQgXmNFZHi1h8Oa0o1GRTiLbyXnxUUOvAiO90xJWQYX%2BudIiW6XbP8Dl2rzUsYUK1%2BiUs%2FtD4HeVy%2FB3hj6s5jTUXzpgycprXEQ%2BuFD%2FL5UNdHUqLdTpMmWgmNwW1osBq2sJOxOp5Th3rlyGWS1alJ8kkFOhvgSFyEmjJlKb2cLse7YH8SbrEB2sTZyaXWNenm%2FJp23mEuARJtwpO&X-Amz-Signature=da1cdb9f9735fbb7def4e5634dc2f07aafe9c73d168aea6d0f3bbdb7c3dcf75f&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e1b064d583768fac&x-notion-source=api)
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

