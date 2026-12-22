# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZOAD624W%2F20261222%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261222T225155Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEG0aCXVzLXdlc3QtMiJIMEYCIQCt3fHvVYzEIHYLsOAgmJzyQvHmY6DwAz6MWFkMCZOCGQIhALaj%2BMe6fWmx3aOzrAxknvPf1CFJ1mSrFdasqQHJqpgsKo4ECDUQABoMNjM3NDIzMTgzODA1IgwzOu7bDqK0fR5EvmQq6wN0bW3NXTE1InNIZ%2BHKFhXHqE9%2FyooLPJpFNopCW50bGQjIAzskXpfTTyWII9jwoht1HRMYW6HYy8LbeGZ3CfeLbvCnm7fNCqtuV9GjlWH%2F8w8iyodoLhiFgQk0YnWoolqk7JVhJNwZRDG9BlnGs5uEvE3wVCNYuVUubvPGEMGK1e1MeMo%2FWqhj%2FJUgtTYAqUDgswaF7ktLYAQesUt8AzHRgdMLPs8alNy2efi2s7VKVVT07WqxOQQ4%2FfKtQVI6p2BNRh1I6n1FrFxUKBD%2F0XY5qwlBOS2fv7ZDCmJjki8DOOW78NH%2B%2BHjf1ygzf5o8AejBOxBzLL%2FL%2FtzNVMfF9ki9UYNYcjjrbtrL%2BndkA%2BTqxB0ugPjB1g8%2Bvlwkr1r9YqGqBkx5PNuUb4IQAdm7G1LuzBhZXj44TKAA9sQsncy3Mrr3GF22tSPca6IDoaFqVxq3t4M0vMoz2LY3OoSC7syLKNaGfNFy92D61Kt%2BHM0dN0Y4rmy9SaP0gQ%2BWwtLb2vXQF23fY1O8heQIhSPp55Efb7K7l9G8VTyM7PdZahF8Tl4x6zctY1C46V40%2BEsB0wov%2BTOeLbM447roeaqy%2BN5NM7QeLCirrXUD89olCoKGLeg9%2FlViiS47rJGM22rJzsFj1cSfolrVgLfbxzCczqvZBjqVARmseSP57pBQjNJnXNvW0KyABD%2FhllqaX38FkToUxB4eEJmYv2bxN66alPloE6JCTf9W4qJNTQGxcyDwRis8bfNkd5LkvYSdyNunZ4t3XpPaYwDPd4JSlIMidsbKPbyVU2YpdteV0qXJ%2Fl2JtbGmmMvT9t%2FXFJ4oVO3cAYBkmpusEkg4uAHpwG5ZvJJGSGdBjNYZU9XC&X-Amz-Signature=768369491a0d11e0ef20c7f7cd2da327a5f4add66dd4f77517afb404ca571853&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=4af94bf35b160a70&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZOAD624W%2F20261222%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261222T225155Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEG0aCXVzLXdlc3QtMiJIMEYCIQCt3fHvVYzEIHYLsOAgmJzyQvHmY6DwAz6MWFkMCZOCGQIhALaj%2BMe6fWmx3aOzrAxknvPf1CFJ1mSrFdasqQHJqpgsKo4ECDUQABoMNjM3NDIzMTgzODA1IgwzOu7bDqK0fR5EvmQq6wN0bW3NXTE1InNIZ%2BHKFhXHqE9%2FyooLPJpFNopCW50bGQjIAzskXpfTTyWII9jwoht1HRMYW6HYy8LbeGZ3CfeLbvCnm7fNCqtuV9GjlWH%2F8w8iyodoLhiFgQk0YnWoolqk7JVhJNwZRDG9BlnGs5uEvE3wVCNYuVUubvPGEMGK1e1MeMo%2FWqhj%2FJUgtTYAqUDgswaF7ktLYAQesUt8AzHRgdMLPs8alNy2efi2s7VKVVT07WqxOQQ4%2FfKtQVI6p2BNRh1I6n1FrFxUKBD%2F0XY5qwlBOS2fv7ZDCmJjki8DOOW78NH%2B%2BHjf1ygzf5o8AejBOxBzLL%2FL%2FtzNVMfF9ki9UYNYcjjrbtrL%2BndkA%2BTqxB0ugPjB1g8%2Bvlwkr1r9YqGqBkx5PNuUb4IQAdm7G1LuzBhZXj44TKAA9sQsncy3Mrr3GF22tSPca6IDoaFqVxq3t4M0vMoz2LY3OoSC7syLKNaGfNFy92D61Kt%2BHM0dN0Y4rmy9SaP0gQ%2BWwtLb2vXQF23fY1O8heQIhSPp55Efb7K7l9G8VTyM7PdZahF8Tl4x6zctY1C46V40%2BEsB0wov%2BTOeLbM447roeaqy%2BN5NM7QeLCirrXUD89olCoKGLeg9%2FlViiS47rJGM22rJzsFj1cSfolrVgLfbxzCczqvZBjqVARmseSP57pBQjNJnXNvW0KyABD%2FhllqaX38FkToUxB4eEJmYv2bxN66alPloE6JCTf9W4qJNTQGxcyDwRis8bfNkd5LkvYSdyNunZ4t3XpPaYwDPd4JSlIMidsbKPbyVU2YpdteV0qXJ%2Fl2JtbGmmMvT9t%2FXFJ4oVO3cAYBkmpusEkg4uAHpwG5ZvJJGSGdBjNYZU9XC&X-Amz-Signature=b5ddc6e0c0dfd6d64d2201437839d777f6711bc0ec0b6d872ecb66977d7a056d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=7a09c3607526a0f3&x-notion-source=api)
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

