# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46675WFOODX%2F20261223%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261223T202936Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDFXVOQIuKpAD8cvYcNeKYEW9M%2FD8inayla2zxO98dx6QIgTzKD0qWAkVLgGG3fypvSGerqAjUKVJ9IH%2FaYPokJF3UqjgQISxAAGgw2Mzc0MjMxODM4MDUiDIQETJOdbleBm26vSSrrA5AXMjo1kE2UNV7LYMCvlh6NLHSxUejdDah%2F3a1asd3%2Fne6UgCieltKcOzfjn9IeKzc1QWEZQq3Te5F3EjLaDjg%2BYsGGJxLm33qywJg9WE0UbhmRrzFH02F3ksmzKf700HdFFu2o%2BqdRCKYmb1jSwcbFBlvNoTSGebmhTCAOoh5woELNnpJdx0o9bKL%2BtUeNqEZcX1wo9EYZrRjxiQeoUcT85W0vbmlj9SJxJ0oXvQX9aNh9BIVHdhgePtkYYsDptd0yA6a6XBTK2EBopwDLDUfvomLnHLdulSvmI4j%2BGxamPbIl2xKp%2BN2g9HS4m%2F5EZjV0le1DFy5tP7D2Pwod5Dem4Tw8FHRyc0BHH%2F7MExepylMNdrLYoom8CpBVXiXerx9q9cZncdFOBjQOZW8F9%2F2xr%2BU4Jmzo%2F6l6mR24hYD%2FfTj5JBGJmmESL1JALWEpGzGezeSIG1fp%2Bjbu0IMge0YIRPWkLTc0uLEsPe9S7m7YDpaXgQvmr2MPizXjr6O%2FlU1PSKBRJxr8sIdkstx1g9WAxqnOr%2F24ZoLGje1SNjnKtwpCFsSeWHBmU53%2BL1D1K2D6BQecth%2FT38oJeSiI4vFPuO1isF1eX8dU7Q5RY3FKx8qDZ5%2FXF%2BY%2BHf4PlAbsE48Jxj63FQa4BnwOMPKvsNkGOpYB1NYwh34JmEQz%2B94xfXAQNHf5ImVQ9ba6OrdilC66zCyizXwfYRJpuXvY6Vsq9HrgktwL1MGNPPEDx8GDG0TVRFwQXJ01vPJNjjvEVCshkdESBTn3rJg1MRXyDBGmjhgYQWTIbbBVRt%2FRoHNhNNg9sCqjCL8Hwhy9GjOYmcAQTkX1guJrWHc6bgZ0LurBI%2FZM2ES9JQwD&X-Amz-Signature=567e339c578a60d9e27265f93e4c25db2ea22c5d9422086f66bcb2d622754525&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=67c41c633b906dc3&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46675WFOODX%2F20261223%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261223T202936Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDFXVOQIuKpAD8cvYcNeKYEW9M%2FD8inayla2zxO98dx6QIgTzKD0qWAkVLgGG3fypvSGerqAjUKVJ9IH%2FaYPokJF3UqjgQISxAAGgw2Mzc0MjMxODM4MDUiDIQETJOdbleBm26vSSrrA5AXMjo1kE2UNV7LYMCvlh6NLHSxUejdDah%2F3a1asd3%2Fne6UgCieltKcOzfjn9IeKzc1QWEZQq3Te5F3EjLaDjg%2BYsGGJxLm33qywJg9WE0UbhmRrzFH02F3ksmzKf700HdFFu2o%2BqdRCKYmb1jSwcbFBlvNoTSGebmhTCAOoh5woELNnpJdx0o9bKL%2BtUeNqEZcX1wo9EYZrRjxiQeoUcT85W0vbmlj9SJxJ0oXvQX9aNh9BIVHdhgePtkYYsDptd0yA6a6XBTK2EBopwDLDUfvomLnHLdulSvmI4j%2BGxamPbIl2xKp%2BN2g9HS4m%2F5EZjV0le1DFy5tP7D2Pwod5Dem4Tw8FHRyc0BHH%2F7MExepylMNdrLYoom8CpBVXiXerx9q9cZncdFOBjQOZW8F9%2F2xr%2BU4Jmzo%2F6l6mR24hYD%2FfTj5JBGJmmESL1JALWEpGzGezeSIG1fp%2Bjbu0IMge0YIRPWkLTc0uLEsPe9S7m7YDpaXgQvmr2MPizXjr6O%2FlU1PSKBRJxr8sIdkstx1g9WAxqnOr%2F24ZoLGje1SNjnKtwpCFsSeWHBmU53%2BL1D1K2D6BQecth%2FT38oJeSiI4vFPuO1isF1eX8dU7Q5RY3FKx8qDZ5%2FXF%2BY%2BHf4PlAbsE48Jxj63FQa4BnwOMPKvsNkGOpYB1NYwh34JmEQz%2B94xfXAQNHf5ImVQ9ba6OrdilC66zCyizXwfYRJpuXvY6Vsq9HrgktwL1MGNPPEDx8GDG0TVRFwQXJ01vPJNjjvEVCshkdESBTn3rJg1MRXyDBGmjhgYQWTIbbBVRt%2FRoHNhNNg9sCqjCL8Hwhy9GjOYmcAQTkX1guJrWHc6bgZ0LurBI%2FZM2ES9JQwD&X-Amz-Signature=a660e58deb8b203adfc26e88f4d8287245fc1c3162cec8280d22411bf1c6462b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=56bd8b798b34e0b5&x-notion-source=api)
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

