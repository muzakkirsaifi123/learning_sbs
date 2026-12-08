# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466UVUD3637%2F20261208%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261208T175628Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBoaCXVzLXdlc3QtMiJHMEUCIQCLQ4uyWz7M%2B6pFylhw7M65fDimbhXnrWOYlaKQl28qJgIgGx72Fmeleo4YJb158YtsSwuhQ4gUMVjrUEQxWdDwGh4qiAQI4v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDEcAVLCgZyqIvJigySrcAw%2FZXp2ZrYj33RO7rJXEipw%2BYZNealzCZ%2Fxh6XQ12uQEBKCnn9iDasmtCSgr1fzRbdGsg93rp1Vq1AooSKm%2BtX3E%2BJFRmSYj83tyvj3gPrbg0Sq%2FweiInxgRN1Ar%2BPCafuCEJXDB2ab%2BOS3EHr%2BEr833T9ScpyQHKF5GnSa8T84xmmZv%2FlLLXSMCq0yq1W5xU5dj9yn69q67%2FIgotUVt3vkLy%2BuaCzZn0vnUyJDgZ4PJxOMjy%2BZqc5dOH2eQtguaFBy9ut1Kt2D8DQynZ05mSB2hRKN4j3j9jZLtEhZ4JVB1HEcxkfuRon4hNfEramXudJEXrRzbi8yVyDywQEyDVTwVZWW5PZDRbDA1tkIny6xxPlBZ%2BwtYRrG%2BbSu%2FoO%2B6xm9GhN3tntgUEdUsqWmft0DfhzS42Q3cgtU%2BW5wb709ineN2QD9I0KnGDMLMbKJrwY1KpkN1vzv4LZCleOBYwE9QC4aGS0wlOz8PRN9IIlLuVL2FIoWYGHqnJXInMqNNlRIKHCR5djBBno7eAwAZL%2FdtTR8kEZOOogjIeSfrElswnb66L4jG3IJHAOfN8VGZ7PYkgGl7Jbs%2FQ1RfG0XkOZKlttG%2FDQ14rlHCqcKTEvpYG8z1XjctdaPq7AvpMMb34NgGOqUBCx5%2FwS%2BIlDwU%2BzFlOeUWRGj6ils%2B3FXp73CEOmZYDyCLJ6z%2Bu29zvlVhEiANvnN786khhF8z7qoZ1ryuCEe1MSFPpfRPI3uMl%2BPlRCrF2yePs2DQwsSrxOnvN7K3vd186BswyflbA2MEznaFFNgKLiqBWhngv1sbIS1iiS53MA6aUZ43Kb3fCmqnCSEmr1CBlOVSd8wzZVp4WR7nb3x5uJ3sqe7v&X-Amz-Signature=8700de8917d32be6211e5795f3d40e42ec1246f3c45d3c99dff66121dd96eb33&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466UVUD3637%2F20261208%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261208T175628Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBoaCXVzLXdlc3QtMiJHMEUCIQCLQ4uyWz7M%2B6pFylhw7M65fDimbhXnrWOYlaKQl28qJgIgGx72Fmeleo4YJb158YtsSwuhQ4gUMVjrUEQxWdDwGh4qiAQI4v%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDEcAVLCgZyqIvJigySrcAw%2FZXp2ZrYj33RO7rJXEipw%2BYZNealzCZ%2Fxh6XQ12uQEBKCnn9iDasmtCSgr1fzRbdGsg93rp1Vq1AooSKm%2BtX3E%2BJFRmSYj83tyvj3gPrbg0Sq%2FweiInxgRN1Ar%2BPCafuCEJXDB2ab%2BOS3EHr%2BEr833T9ScpyQHKF5GnSa8T84xmmZv%2FlLLXSMCq0yq1W5xU5dj9yn69q67%2FIgotUVt3vkLy%2BuaCzZn0vnUyJDgZ4PJxOMjy%2BZqc5dOH2eQtguaFBy9ut1Kt2D8DQynZ05mSB2hRKN4j3j9jZLtEhZ4JVB1HEcxkfuRon4hNfEramXudJEXrRzbi8yVyDywQEyDVTwVZWW5PZDRbDA1tkIny6xxPlBZ%2BwtYRrG%2BbSu%2FoO%2B6xm9GhN3tntgUEdUsqWmft0DfhzS42Q3cgtU%2BW5wb709ineN2QD9I0KnGDMLMbKJrwY1KpkN1vzv4LZCleOBYwE9QC4aGS0wlOz8PRN9IIlLuVL2FIoWYGHqnJXInMqNNlRIKHCR5djBBno7eAwAZL%2FdtTR8kEZOOogjIeSfrElswnb66L4jG3IJHAOfN8VGZ7PYkgGl7Jbs%2FQ1RfG0XkOZKlttG%2FDQ14rlHCqcKTEvpYG8z1XjctdaPq7AvpMMb34NgGOqUBCx5%2FwS%2BIlDwU%2BzFlOeUWRGj6ils%2B3FXp73CEOmZYDyCLJ6z%2Bu29zvlVhEiANvnN786khhF8z7qoZ1ryuCEe1MSFPpfRPI3uMl%2BPlRCrF2yePs2DQwsSrxOnvN7K3vd186BswyflbA2MEznaFFNgKLiqBWhngv1sbIS1iiS53MA6aUZ43Kb3fCmqnCSEmr1CBlOVSd8wzZVp4WR7nb3x5uJ3sqe7v&X-Amz-Signature=a2281e43165c3976af5f8f67ac0cea51d546a1b095ebeb9898dacb8f206e4084&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

