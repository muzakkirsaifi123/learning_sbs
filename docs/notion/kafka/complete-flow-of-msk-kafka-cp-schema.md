# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VN6GJS42%2F20261204%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261204T093340Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIAxb6Nx2QvxMWxOwNflzkb%2FEtS2Tpuw3WfmJYZlf0hKyAiEAtH7dsrhkxewOZsQJYpJ6uIFu09JL8NpuKwkH5PtB20Uq%2FwMIehAAGgw2Mzc0MjMxODM4MDUiDN9F%2BfB%2FgsFve5XdkyrcAzCMDNgUDdVJ39me3oBYm2t1CueYaP%2BfsSd00671P5ySMhVzqw%2BgGj1xYwk%2B%2FZZwUpYsXFKywMn9kH4OAvdog40xPKPpVulWC0IidzZV1IbcyNaxOeNCYuU7qQzIN3nG8T2ByFlCzwYZ6NdtplSMEbNN97mbyP99DWKk8ZvXwu%2F7D5qIZ8fvAuKbE26yv4zJ%2Ft5g7IWNeot0odJt1xVaV4UtX75cj9mkVs5LzzooV4xVjRvUQmuJ9HTN8XZz06POtMJ4HxRrByo9ToFDgLFYep9RJSVaoDyjT1p3d8Q9IL%2BGsWsx4LympAwUeVHNx%2FpGzy1zGXaDdJnNkcA%2FKZWQpEuwC0XqBPq02WUJCtYvE%2BJ2tly7MLhnnBcjQEYlxEW2xvkbHT199dAM2JksfyfoQK1Aser9dRo4%2BsFFeWDwn564FUWqrCpE7a8wbqm7oXgIgxwBQO9Y1D6KRm8DEYqZzkqtJIhSpYWVpAu6Z8UJZajGra%2FaCSms9XMOntNOtJJXMzKBS7yFxmfm0VX%2FdCpnWwUjfI%2BGlfKNbXwGybXblZZA7hzVzBQkDyJH6cVkoDINTLmI3rEBw%2B6mJStTkAMaUg9LFceb%2FlKLFjrltRweCkkZX%2F2MtpbV8bUsrX%2F9MNeLytgGOqUBkbJfm5qJ0Sp5WOTtmYJy3qVYsk9%2Bhfm2Clfh6eF5jYoBKn6ukqVCozFQNJB%2FxMXPUAZKdUK2vAHdgKuTxpZWA7eAEbuCOaexZg597pBW8U2UzqWl9xyKSMbZXLTAFMXER7eJdNPHc2WkROfFpfoco4MV6RnLUpDSFErs4RPAXeHYGMGFH2VYJL7P5tIVT1KXnvg%2F9AgDJHXfGkxKXnwysgky2k9N&X-Amz-Signature=c29d1cbcef49e210ea52dd0f98601c1a421e519ad518cf4a1a3868db75cb5c6b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VN6GJS42%2F20261204%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261204T093340Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIAxb6Nx2QvxMWxOwNflzkb%2FEtS2Tpuw3WfmJYZlf0hKyAiEAtH7dsrhkxewOZsQJYpJ6uIFu09JL8NpuKwkH5PtB20Uq%2FwMIehAAGgw2Mzc0MjMxODM4MDUiDN9F%2BfB%2FgsFve5XdkyrcAzCMDNgUDdVJ39me3oBYm2t1CueYaP%2BfsSd00671P5ySMhVzqw%2BgGj1xYwk%2B%2FZZwUpYsXFKywMn9kH4OAvdog40xPKPpVulWC0IidzZV1IbcyNaxOeNCYuU7qQzIN3nG8T2ByFlCzwYZ6NdtplSMEbNN97mbyP99DWKk8ZvXwu%2F7D5qIZ8fvAuKbE26yv4zJ%2Ft5g7IWNeot0odJt1xVaV4UtX75cj9mkVs5LzzooV4xVjRvUQmuJ9HTN8XZz06POtMJ4HxRrByo9ToFDgLFYep9RJSVaoDyjT1p3d8Q9IL%2BGsWsx4LympAwUeVHNx%2FpGzy1zGXaDdJnNkcA%2FKZWQpEuwC0XqBPq02WUJCtYvE%2BJ2tly7MLhnnBcjQEYlxEW2xvkbHT199dAM2JksfyfoQK1Aser9dRo4%2BsFFeWDwn564FUWqrCpE7a8wbqm7oXgIgxwBQO9Y1D6KRm8DEYqZzkqtJIhSpYWVpAu6Z8UJZajGra%2FaCSms9XMOntNOtJJXMzKBS7yFxmfm0VX%2FdCpnWwUjfI%2BGlfKNbXwGybXblZZA7hzVzBQkDyJH6cVkoDINTLmI3rEBw%2B6mJStTkAMaUg9LFceb%2FlKLFjrltRweCkkZX%2F2MtpbV8bUsrX%2F9MNeLytgGOqUBkbJfm5qJ0Sp5WOTtmYJy3qVYsk9%2Bhfm2Clfh6eF5jYoBKn6ukqVCozFQNJB%2FxMXPUAZKdUK2vAHdgKuTxpZWA7eAEbuCOaexZg597pBW8U2UzqWl9xyKSMbZXLTAFMXER7eJdNPHc2WkROfFpfoco4MV6RnLUpDSFErs4RPAXeHYGMGFH2VYJL7P5tIVT1KXnvg%2F9AgDJHXfGkxKXnwysgky2k9N&X-Amz-Signature=a9a2ea5da8a058be2614973b254a080d5c22732db4bef25e232765c84d952c74&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

