# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466W6UDS2GF%2F20261213%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261213T055253Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCICPh55N0oK1JTCE1Gm9fnCN1d7ieGQOFNwWFoOiL1veAAiEA6sIwfWEgreEJEmQ1DXkEzXp9lA8dz9xKZOMqbao6%2B3Aq%2FwMISxAAGgw2Mzc0MjMxODM4MDUiDAlYOVHIbMhj5WgwaircAxe1KC0EaUZUXFbZOxHyMIBYP6zb2UqhMIC6q9xyTgEUu34DFN1osfih7Meft0c9OaqJDlC3iCL37lwmoHhmh%2BMThs0SZn4nsTSPREGxnWb1zNoy0%2Fg4qT%2FeMiSZ2ZnNKRWtHO4dlunGoaB69CiAQCL%2FKPOG82I5aGR6eEdeQJUAA0RQwiRRtk4zvnKbsFo7LIE0FMD%2FZdxSsqIfP4O7WGYSPz5h7rBHf5%2B%2FxRqnEv2K63MNsf%2BHh4smC7g7OK6%2BCf%2FlnOX%2FOpl9QSLO4n7mgdS8g2GbHliwWj4aPYP7wabNMlUiATuCsmDjk9gTnVdOxtNWMwkGHtlzgshGitgCgP%2BSHjYKugeBlOzrC1GhF%2Fc9rmFvEfOItJdgMbdVT8pmfB%2BCEHEV%2F590Adp45GDbmdbugiqgkmQMLrsjjVxkVkQfAMwOqCs0tSZSaAlqYYG8BFMVY5RyqoW4mcGz%2BzTgScKaGHOcwaXmJlEIMnOE7aD3VzBlF%2Fy5B81J843wXbH%2Fie8PmlcytCizC%2Fa%2Fa2ZxaLEGL%2B7XZmQZV4gYm1yuAJXHEJs8M4Z5DWhW4NodK2Kd86ULumGl56Ht3I5FqrJcUv7I7YV0c%2FxVXBuO2%2FR5DignMFrLWEYb3qx9ri6OMNOH%2BNgGOqUBlOogjpgycg0LAQ7kVowyOskhgeT%2FFwSyrF6aljd2SfbhyrEeDJT0naMWI8p8AaBu7IopL3F8kzKVt7WHCcsJWtYl%2BOgDzrHPuOUagQ%2FkvEUGDJO5nZEn36UB0YAKjdZ1ZgwuCwL3nWNUjFNVUkZiNdc029aTfrz9iV7EmGSlr1BtWzPzDjQnpdSrUDi6xcXktyciAws54N1x0lniejJRt4InrKEk&X-Amz-Signature=f99c675e6a29a4508d246876dc518131c0f9e87344e4cbfaaee7a3f5fd3235ff&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=d30eb6b2a6bb23fd&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466W6UDS2GF%2F20261213%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261213T055253Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEIP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCICPh55N0oK1JTCE1Gm9fnCN1d7ieGQOFNwWFoOiL1veAAiEA6sIwfWEgreEJEmQ1DXkEzXp9lA8dz9xKZOMqbao6%2B3Aq%2FwMISxAAGgw2Mzc0MjMxODM4MDUiDAlYOVHIbMhj5WgwaircAxe1KC0EaUZUXFbZOxHyMIBYP6zb2UqhMIC6q9xyTgEUu34DFN1osfih7Meft0c9OaqJDlC3iCL37lwmoHhmh%2BMThs0SZn4nsTSPREGxnWb1zNoy0%2Fg4qT%2FeMiSZ2ZnNKRWtHO4dlunGoaB69CiAQCL%2FKPOG82I5aGR6eEdeQJUAA0RQwiRRtk4zvnKbsFo7LIE0FMD%2FZdxSsqIfP4O7WGYSPz5h7rBHf5%2B%2FxRqnEv2K63MNsf%2BHh4smC7g7OK6%2BCf%2FlnOX%2FOpl9QSLO4n7mgdS8g2GbHliwWj4aPYP7wabNMlUiATuCsmDjk9gTnVdOxtNWMwkGHtlzgshGitgCgP%2BSHjYKugeBlOzrC1GhF%2Fc9rmFvEfOItJdgMbdVT8pmfB%2BCEHEV%2F590Adp45GDbmdbugiqgkmQMLrsjjVxkVkQfAMwOqCs0tSZSaAlqYYG8BFMVY5RyqoW4mcGz%2BzTgScKaGHOcwaXmJlEIMnOE7aD3VzBlF%2Fy5B81J843wXbH%2Fie8PmlcytCizC%2Fa%2Fa2ZxaLEGL%2B7XZmQZV4gYm1yuAJXHEJs8M4Z5DWhW4NodK2Kd86ULumGl56Ht3I5FqrJcUv7I7YV0c%2FxVXBuO2%2FR5DignMFrLWEYb3qx9ri6OMNOH%2BNgGOqUBlOogjpgycg0LAQ7kVowyOskhgeT%2FFwSyrF6aljd2SfbhyrEeDJT0naMWI8p8AaBu7IopL3F8kzKVt7WHCcsJWtYl%2BOgDzrHPuOUagQ%2FkvEUGDJO5nZEn36UB0YAKjdZ1ZgwuCwL3nWNUjFNVUkZiNdc029aTfrz9iV7EmGSlr1BtWzPzDjQnpdSrUDi6xcXktyciAws54N1x0lniejJRt4InrKEk&X-Amz-Signature=d90a8c85d87b7014cf0dab6104d22059bc292c3e1d3ba97387043f0215f1215b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=1320bd813e085af1&x-notion-source=api)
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

