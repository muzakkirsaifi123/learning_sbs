# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SUGUUHMQ%2F20261230%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261230T210812Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECoaCXVzLXdlc3QtMiJGMEQCIHlgNRuGt7j9FTenYX9LeFqot1ZgQqXKzBlZmdoGmxUvAiABf4peFg3Ev8KoTzQtbKWQy9HkFQxLqmU6kJSYbB26iiqXBAjz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMZPndP9hfuvchfcPoKusD1Z6F3RLBth7R25UaOv00rL%2BE8v2T7qjRWBZYaXKNDkCvtUatlxgiR194TYXCBh71qR1JO2Jca2DYQObwUyUNxAlkX%2By9hfOAwTU74SiZLk%2FQ%2BCINBZ3%2FwhUbgY9omj8seVxp%2BjLNfU9VAcasqC8lZSm8y3WsmbcMwYrw1xofWUcqbc35YId%2FZrJdUTFr5AhQXI4v%2Bn91xt1Dmhq%2BGh9wLqQbobb7D60%2FvmyH7sPMXYIMsO6vurYxEhV%2FXhcwZYfDxaaoeeJf7GvG%2BNvS1V5uX41q3zDosPVVzRnVEyTz1yaeIpNNJMbo5Op9J9dM2ePnaOn%2B9bJYZ4e%2FdCb4S1KIeibjcyTS9cJ2BOSPUWrHDO1LYJJDB%2FGOUJnhaDzsH%2BoAAtjGqRXg%2FZhUVAhKLameI%2FG2f5wfotX3%2FSVqFwr8x%2FichBN6ahRkY1ky%2BJwdNcudTuTKOH3sKglQcd8aEhklIx5FkSrJu5QYK%2Fnzlkq5zB33bvAYxACRgkQjFOhM8ONi3sPlXkK7C0EDUjgdxYoUcFECiEyU%2FGdHHK4YGypJwgqaqg94ia%2BWFtpU0qgWoqlanNJq5m8%2B0IVHPEaMzxXc1gGiz9kr5znmonZB1i1FnDZX8O5%2FyUg5Kh1xOg1JKmUCJ3UFGGz%2B14Uj%2FyEwpojV2QY6lwER7lgbPKWa2%2Fq2MvKmiDyXeuvuJgGnX2ELEyxv83WJ5J4KTF0Gp4MVUdfe08tAOpp7Z1wclh2qPeAZhAG4Fzk4MJN381YhAmisSgxCqmLeM6YNz2ATMJEhTQtwV0LjDyagh%2BDDtFlp5JEMviZxwNtFfyKI%2FM2L6PmTJCtw5kYzUBYgnXMOBSP89if9EXMcr79OxBPEnyXV&X-Amz-Signature=58b1518858a3e9b0cc7c453562d1a462bcc03e9e53044264895da93901455bc3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=b790794dd41bd413&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SUGUUHMQ%2F20261230%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261230T210812Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECoaCXVzLXdlc3QtMiJGMEQCIHlgNRuGt7j9FTenYX9LeFqot1ZgQqXKzBlZmdoGmxUvAiABf4peFg3Ev8KoTzQtbKWQy9HkFQxLqmU6kJSYbB26iiqXBAjz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMZPndP9hfuvchfcPoKusD1Z6F3RLBth7R25UaOv00rL%2BE8v2T7qjRWBZYaXKNDkCvtUatlxgiR194TYXCBh71qR1JO2Jca2DYQObwUyUNxAlkX%2By9hfOAwTU74SiZLk%2FQ%2BCINBZ3%2FwhUbgY9omj8seVxp%2BjLNfU9VAcasqC8lZSm8y3WsmbcMwYrw1xofWUcqbc35YId%2FZrJdUTFr5AhQXI4v%2Bn91xt1Dmhq%2BGh9wLqQbobb7D60%2FvmyH7sPMXYIMsO6vurYxEhV%2FXhcwZYfDxaaoeeJf7GvG%2BNvS1V5uX41q3zDosPVVzRnVEyTz1yaeIpNNJMbo5Op9J9dM2ePnaOn%2B9bJYZ4e%2FdCb4S1KIeibjcyTS9cJ2BOSPUWrHDO1LYJJDB%2FGOUJnhaDzsH%2BoAAtjGqRXg%2FZhUVAhKLameI%2FG2f5wfotX3%2FSVqFwr8x%2FichBN6ahRkY1ky%2BJwdNcudTuTKOH3sKglQcd8aEhklIx5FkSrJu5QYK%2Fnzlkq5zB33bvAYxACRgkQjFOhM8ONi3sPlXkK7C0EDUjgdxYoUcFECiEyU%2FGdHHK4YGypJwgqaqg94ia%2BWFtpU0qgWoqlanNJq5m8%2B0IVHPEaMzxXc1gGiz9kr5znmonZB1i1FnDZX8O5%2FyUg5Kh1xOg1JKmUCJ3UFGGz%2B14Uj%2FyEwpojV2QY6lwER7lgbPKWa2%2Fq2MvKmiDyXeuvuJgGnX2ELEyxv83WJ5J4KTF0Gp4MVUdfe08tAOpp7Z1wclh2qPeAZhAG4Fzk4MJN381YhAmisSgxCqmLeM6YNz2ATMJEhTQtwV0LjDyagh%2BDDtFlp5JEMviZxwNtFfyKI%2FM2L6PmTJCtw5kYzUBYgnXMOBSP89if9EXMcr79OxBPEnyXV&X-Amz-Signature=9ad1f4309038f2223cc5e4e784d24847ef89c1dc9b0ad59328ad35c47f23af61&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=bd22e139322967f7&x-notion-source=api)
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

