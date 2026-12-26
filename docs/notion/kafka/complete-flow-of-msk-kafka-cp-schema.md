# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663Z7RJVDJ%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T093555Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDa%2BFDtFtN0zEv7QiJ8unKRwv8arwxc1osm0Ep7JcMJAgIgW4QxvHN2cr55UUEm3VuT05OCi%2BlbnCw4h0%2BkXREg9jwqlwQIhf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDI5cfYLNW4SCoXhYKyrrA7luwn6ja1VyVjSgYEeNOqQCsN1yyaTVLJa8fLGyYDmJ8Yhn2bKBKK85QOrczz198bqyKom6soh0kDoilgayuKkHYg6Z4VjfTru1743g%2F%2BlVs5Xk5fev4v1oZFRleVFQwvG0ax%2BdFmjJd5kA1qjpIJv3UnsCRjBG7fzYnTZ069ZP%2FIFGnjCk7O1gc23yvyFXeYdawY4aHq9BpcpX11Y1R4ylcood%2B19cWc7fEunGZ3RMrgsIxLh1yCuginofJajYAG84cFqpNtQk2%2FGz0Xz%2BclvQukAh6HoefPH9vLnp6DqS%2FtUKCY9lg7k3BRaTCXxVoX2wLQtCo%2FdqHdgV9Z9fVYI1sTUZuyQGLNQF1vBSiSDyMm6CJctBghMXJaQtCNhOa19%2FthsU2U%2FRsAZC3d1Mo9FB%2FR7QG4vt9rZ8bZj%2BBJ3%2FqLvU%2Fi1WfxmVtiktv6OKi%2FJcxappw55KjBincF8UgPysu%2F2oJqcWXErKR4Yo9Lb2ODXeN3wuha5P92NPVX82hN36%2Bo5M7DZ3zaYp1GxjkvFLv6s5KPkAuxgxd%2B2KpWl%2F7vWce%2F12TEDDdP0%2Bdu7kCfrhXuaKxKxy8O%2BSQnV9jXkJRatw0zIPOv%2BnfUyNoDWbm16fi8uyK%2BtJ8bBS7Gq1jAtUjHS1Ex0CxymBMLn6vNkGOpYBjf1zuHtUQsALvr8BFuwll4RX%2B9HcCeJSHODj1YFOvnLe7uB4VYNJQksTwnXAmY9%2BCXFkanDbFKCyD%2BQCoCL8fNKJLB7H%2FNGI93idq5HI6Ehdr4UJzGeVad4INXPeFccpp7mR%2ByBE5J%2FgtWdnFj%2B0ejHeVq8R2Mh7iuRV8N4BrEatnMfGa2s%2B8l8hEozmjTm4y5RpyeWe&X-Amz-Signature=acd84e7d4d85124659b83852f7d1f7168424e3dac0fea258fccf10e3b9a2c490&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=b7c1f2a65801e17a&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663Z7RJVDJ%2F20261226%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261226T093555Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDa%2BFDtFtN0zEv7QiJ8unKRwv8arwxc1osm0Ep7JcMJAgIgW4QxvHN2cr55UUEm3VuT05OCi%2BlbnCw4h0%2BkXREg9jwqlwQIhf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDI5cfYLNW4SCoXhYKyrrA7luwn6ja1VyVjSgYEeNOqQCsN1yyaTVLJa8fLGyYDmJ8Yhn2bKBKK85QOrczz198bqyKom6soh0kDoilgayuKkHYg6Z4VjfTru1743g%2F%2BlVs5Xk5fev4v1oZFRleVFQwvG0ax%2BdFmjJd5kA1qjpIJv3UnsCRjBG7fzYnTZ069ZP%2FIFGnjCk7O1gc23yvyFXeYdawY4aHq9BpcpX11Y1R4ylcood%2B19cWc7fEunGZ3RMrgsIxLh1yCuginofJajYAG84cFqpNtQk2%2FGz0Xz%2BclvQukAh6HoefPH9vLnp6DqS%2FtUKCY9lg7k3BRaTCXxVoX2wLQtCo%2FdqHdgV9Z9fVYI1sTUZuyQGLNQF1vBSiSDyMm6CJctBghMXJaQtCNhOa19%2FthsU2U%2FRsAZC3d1Mo9FB%2FR7QG4vt9rZ8bZj%2BBJ3%2FqLvU%2Fi1WfxmVtiktv6OKi%2FJcxappw55KjBincF8UgPysu%2F2oJqcWXErKR4Yo9Lb2ODXeN3wuha5P92NPVX82hN36%2Bo5M7DZ3zaYp1GxjkvFLv6s5KPkAuxgxd%2B2KpWl%2F7vWce%2F12TEDDdP0%2Bdu7kCfrhXuaKxKxy8O%2BSQnV9jXkJRatw0zIPOv%2BnfUyNoDWbm16fi8uyK%2BtJ8bBS7Gq1jAtUjHS1Ex0CxymBMLn6vNkGOpYBjf1zuHtUQsALvr8BFuwll4RX%2B9HcCeJSHODj1YFOvnLe7uB4VYNJQksTwnXAmY9%2BCXFkanDbFKCyD%2BQCoCL8fNKJLB7H%2FNGI93idq5HI6Ehdr4UJzGeVad4INXPeFccpp7mR%2ByBE5J%2FgtWdnFj%2B0ejHeVq8R2Mh7iuRV8N4BrEatnMfGa2s%2B8l8hEozmjTm4y5RpyeWe&X-Amz-Signature=2b3ca5b144b12658a6af4ec688e43e4d5e8c966306f6890fe76861bb2eafbd8d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=89c1c742d7fbbe28&x-notion-source=api)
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

