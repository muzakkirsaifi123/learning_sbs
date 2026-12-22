# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YKEJ6F4T%2F20261222%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261222T060527Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFwaCXVzLXdlc3QtMiJGMEQCIHBWJL4v%2Fe09NtRWMMya%2BARJMs8tbQmTaQBwRtZg2xqYAiBIgFuYqcWbaD4Ta4%2FMI1R2wqfAB6wBgKSh3eBMCa7T2yqOBAglEAAaDDYzNzQyMzE4MzgwNSIMPKJb4ajY2F775dT1KusDmZmmUEes4hI%2B7XuidPfVaaHvwZCqTzpws4%2F0hDcA6Rqg89QI7OCyfFKyi3hHFsKAL5P6MIRPbXime1fNnRlGjec%2BT%2BilWAzZ9VwSHrECCvsi6yVfYZurBqOaU00h5fx25I7yWPjol03ULNT3WDuku2L0WzLhI9a9ASBLi4rlc34MYXCtal28KrvRLoevlMQCkBsNVTVZA3qsYXVenoBeM3gcYjxDfjJ6riVIkPlySoaOx0EDl8kLhVjBcBXSk5ffW%2BHDlShmnTn9Kg38N0iLEGHPgaZ4vgW%2F8fPnecKdjUxoW3yOeWQTHldjRvMMZH3HxvGm%2FMS3mVdA2JUbFRnzxvxbl%2Bbi%2B8H9SXx%2FVthv6uLa4K4o0dInT9MAX%2FCf9vn%2F6myfXvGtxUp5z%2BvwsBqZFkEbBnNL%2BIrPdSjQeNsuaTIFKCK88UPUk4gu4uVtwhF4x8J0whvuhpU1ItmRMJISEtqjizzRrOpwbDdXIhSakciBmxXw8bPfrz%2BjnUl9MT0Jqytv3h%2FdK8JJfs93WlM42IjGZp09KCsGIlsjwipVRo8yGYa8JwQ0JJWqLypoQeq52i3rlpZYlruqPv2vnjzdkApNmZVkDaIkOBfxGigeHb70Y8I7E2L%2F6wsb1O0mRnvAoGtLFjLJmLbMAtQw%2Bean2QY6lwEWtdrmNFZH62PJ8KiT8ch3Q%2Bb6krNu%2BECJgNU5%2BpCjWiv7rOuRPzIQTY1ys%2BaG9E0EfIGlMx%2FTFGU69ah8mW0dvjF9wnahESvKqJQRhXyPt8wEiycpnbBmIwyeyT0RCWSBLrYZgrsoZP5jKyGaYCKq0ispcbT788XB4dm1txNMGJOs%2BDNrd8N%2BttpFeDNUQYonvdtVjdr8&X-Amz-Signature=096c7694c29c6c75afde164e14c5a8c259095d3a33e6e5df36f03f63a92bf8e5&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=f7d41f680e64905f&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YKEJ6F4T%2F20261222%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261222T060527Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFwaCXVzLXdlc3QtMiJGMEQCIHBWJL4v%2Fe09NtRWMMya%2BARJMs8tbQmTaQBwRtZg2xqYAiBIgFuYqcWbaD4Ta4%2FMI1R2wqfAB6wBgKSh3eBMCa7T2yqOBAglEAAaDDYzNzQyMzE4MzgwNSIMPKJb4ajY2F775dT1KusDmZmmUEes4hI%2B7XuidPfVaaHvwZCqTzpws4%2F0hDcA6Rqg89QI7OCyfFKyi3hHFsKAL5P6MIRPbXime1fNnRlGjec%2BT%2BilWAzZ9VwSHrECCvsi6yVfYZurBqOaU00h5fx25I7yWPjol03ULNT3WDuku2L0WzLhI9a9ASBLi4rlc34MYXCtal28KrvRLoevlMQCkBsNVTVZA3qsYXVenoBeM3gcYjxDfjJ6riVIkPlySoaOx0EDl8kLhVjBcBXSk5ffW%2BHDlShmnTn9Kg38N0iLEGHPgaZ4vgW%2F8fPnecKdjUxoW3yOeWQTHldjRvMMZH3HxvGm%2FMS3mVdA2JUbFRnzxvxbl%2Bbi%2B8H9SXx%2FVthv6uLa4K4o0dInT9MAX%2FCf9vn%2F6myfXvGtxUp5z%2BvwsBqZFkEbBnNL%2BIrPdSjQeNsuaTIFKCK88UPUk4gu4uVtwhF4x8J0whvuhpU1ItmRMJISEtqjizzRrOpwbDdXIhSakciBmxXw8bPfrz%2BjnUl9MT0Jqytv3h%2FdK8JJfs93WlM42IjGZp09KCsGIlsjwipVRo8yGYa8JwQ0JJWqLypoQeq52i3rlpZYlruqPv2vnjzdkApNmZVkDaIkOBfxGigeHb70Y8I7E2L%2F6wsb1O0mRnvAoGtLFjLJmLbMAtQw%2Bean2QY6lwEWtdrmNFZH62PJ8KiT8ch3Q%2Bb6krNu%2BECJgNU5%2BpCjWiv7rOuRPzIQTY1ys%2BaG9E0EfIGlMx%2FTFGU69ah8mW0dvjF9wnahESvKqJQRhXyPt8wEiycpnbBmIwyeyT0RCWSBLrYZgrsoZP5jKyGaYCKq0ispcbT788XB4dm1txNMGJOs%2BDNrd8N%2BttpFeDNUQYonvdtVjdr8&X-Amz-Signature=937ce417b17244e1794fc0e5de9cd6bec94ebc7a89cc88daa606497695b0d579&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=92549cceab9b3f50&x-notion-source=api)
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

