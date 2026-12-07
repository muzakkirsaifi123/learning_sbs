# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RJSC3647%2F20261207%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261207T125543Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCg6hP%2BRLRw%2FEEnaeEeOCfWsHlGs%2FoAiS4IPOCye0XcDQIgXFmQLTyZnfvOf7qumdBKVnTEuRbwdARc%2B0hJA%2Bfqv8AqiAQIxf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDJ9%2F4HR5xPGSXpdK6yrcA1A73%2Be3zQBfZHQaf%2Fbl04L3ydurKlA4UljCsBkaMXHrMZZwGsm8zjThTVehR0hb9CnP7dARZkcmbMgXMUZkHvXr1cDdObJ%2FKZBa0tMvfWg7VtxDi4x4yvqiRqxeZ7MHXfEGyo6hAHzedTpGtTeOI4y2eVL9JRgmoCU5bmtRkzSOVcfI4FNVmPrJVeEQDnoPskURZqjcuEB21UrCM1gvX0zgFdtVP1NX%2FwT4Qlf%2Brr6AYK9imdh9373fjyvTsG%2FBk8XjJXIzFrQS3BkPLdfka1XNwwxRv25RKGBJwgqoa9BpBaa4Fg%2FMYFJPNK5x1pkpEEgOOIK06Ce%2Fr%2BKmX6FKx%2BMxvGD2OFtS5ChWG3L3cFZICH8q7lrZA9EkaXrV7ka3pWCcep4CEyJ%2F1pGFUzM65meQT38xYxVXdGMh0jdkoZrcg99VBtj%2B5e5cRXpaJ9P3HUiKgSjcbBsURtmue1GfJMWGuGFLYrc12wkOYLt0B7GbsEh9qa9LS24%2B3ofhPjtxvDGahSP1iYsaldr56ZXTXI9BHv%2BeFu4B1mryqpyIpxU2QOUck%2BQ1MOvM%2B7eRsfHm0BVrLhJUpWicqtW5mIu%2BmYU1Gz3X55iqRb1%2FjAypLymg1dl6G9uiTcjCo%2BmXMMHD2tgGOqUB0cDLTohbpkT6b5hwby%2FAfZUh3qCWerHiCXzTZTDHKFl4yBweqZY5Izrqag2OEVWhNfqcmih6eSTfY5u%2FeoYnAgkmEVBrTDMTT0HqIe7mreYn4kwPc1V95Skhj8bltFgd%2BffmN5t4TQdE74IAsO93Qko6EV3uBCsqyq8%2BkEiJlApuVd30QA%2FZH%2B5VtVCC20IAxP69WXQz7mc3zkh9%2BEhOcQ6B2PE5&X-Amz-Signature=d6a69ae48f2d9cfb0eb4041e77fa7e6c65a53129da46243342904b14a06163ed&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466RJSC3647%2F20261207%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261207T125543Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCg6hP%2BRLRw%2FEEnaeEeOCfWsHlGs%2FoAiS4IPOCye0XcDQIgXFmQLTyZnfvOf7qumdBKVnTEuRbwdARc%2B0hJA%2Bfqv8AqiAQIxf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDJ9%2F4HR5xPGSXpdK6yrcA1A73%2Be3zQBfZHQaf%2Fbl04L3ydurKlA4UljCsBkaMXHrMZZwGsm8zjThTVehR0hb9CnP7dARZkcmbMgXMUZkHvXr1cDdObJ%2FKZBa0tMvfWg7VtxDi4x4yvqiRqxeZ7MHXfEGyo6hAHzedTpGtTeOI4y2eVL9JRgmoCU5bmtRkzSOVcfI4FNVmPrJVeEQDnoPskURZqjcuEB21UrCM1gvX0zgFdtVP1NX%2FwT4Qlf%2Brr6AYK9imdh9373fjyvTsG%2FBk8XjJXIzFrQS3BkPLdfka1XNwwxRv25RKGBJwgqoa9BpBaa4Fg%2FMYFJPNK5x1pkpEEgOOIK06Ce%2Fr%2BKmX6FKx%2BMxvGD2OFtS5ChWG3L3cFZICH8q7lrZA9EkaXrV7ka3pWCcep4CEyJ%2F1pGFUzM65meQT38xYxVXdGMh0jdkoZrcg99VBtj%2B5e5cRXpaJ9P3HUiKgSjcbBsURtmue1GfJMWGuGFLYrc12wkOYLt0B7GbsEh9qa9LS24%2B3ofhPjtxvDGahSP1iYsaldr56ZXTXI9BHv%2BeFu4B1mryqpyIpxU2QOUck%2BQ1MOvM%2B7eRsfHm0BVrLhJUpWicqtW5mIu%2BmYU1Gz3X55iqRb1%2FjAypLymg1dl6G9uiTcjCo%2BmXMMHD2tgGOqUB0cDLTohbpkT6b5hwby%2FAfZUh3qCWerHiCXzTZTDHKFl4yBweqZY5Izrqag2OEVWhNfqcmih6eSTfY5u%2FeoYnAgkmEVBrTDMTT0HqIe7mreYn4kwPc1V95Skhj8bltFgd%2BffmN5t4TQdE74IAsO93Qko6EV3uBCsqyq8%2BkEiJlApuVd30QA%2FZH%2B5VtVCC20IAxP69WXQz7mc3zkh9%2BEhOcQ6B2PE5&X-Amz-Signature=8223e9e6f072437c42bf8f395fc0127fbcf900a78b62739d19ad2924c804109e&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

