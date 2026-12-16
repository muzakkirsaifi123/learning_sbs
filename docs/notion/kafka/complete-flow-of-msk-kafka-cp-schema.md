# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZXOIL6VX%2F20261216%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261216T054521Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEMv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIGFdLf3sj1EbwtHcg96B4dbzfojSXu%2F2cHsNFXmazCoEAiEAw3R3aYdq470PI%2FP08u2iKsJYvP5DdG4cXw6gsyitNF0qiAQIlP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDNBb%2FbJcKFO6HlkCSCrcAwnYkOS1k0b6DH0cRnUmUSyjzfYK1IRVNOIzNtaJSkJLnl%2BUPmVLdxh%2Bp%2FjjDgMtiJDF2yY%2FUqQ979TgeWauw2LZ3OsMbukCwf2wfQ9ZYSq3VNq5sRrrU%2BVWzx74sPfm7BlSr3n%2F0GNZ0JoY1DlVlUZQ8K9d8cgELPDDuIn%2FLi5YCxc8TWn2IaA7ozqhCIYtnHzfvnH6OQhaXhYwRGUphGEkKtNxz4QWD9v0cmb3IdE6fPtAXCPegFrcVw6kRKjvo0V2Uwc6uqmbEfEG5mDQNjki0IDrGImF8d%2F4zo4wlmHa0%2FXSoj984KMcIr%2BTnoVOm6OhuvQffAOCmoQVtnPp8EIMdc5lJnw%2BT0HjeuXLCLgaKBswUVSzcZReXuCls25sO%2BWzYrmBYFVFiOSdTsC2hM8IoR4%2BUCz9wcM%2B3HHF6uj%2FXf1BaOFYAQLsvwuR9JJdjQrfGk2klNJgVghDQNFN6%2BLNwqCPm2hT%2BKIX%2FV11Dw%2F78P%2F%2FOM97P8HgZrYunZdaXzwG9OgS44ZDP7lmW38GNgXp7heI0oWRJZP%2BeiibsGMEJ1Vne1Pb8qIZNdqLRpJ9DTSo%2F8%2F4Vd5OxJAPy3OFz009SMaZetPCFbcRg6fluD17s5f%2FpzqIR%2B0TbcNSMLD6h9kGOqUB3vuxbpHToMRJeqi4t8iX7KV0P1aHoYTHaPAUkRTzys8ujO7VavYF4tOMrMYae8JOGycmNwLYd6buBuF5p8d%2BVQWXpDa3G4Y%2Ba1%2FamoJVX03rx45vXarA6urtYc4of2NrsntX5nQZsSPeQ8b0aTEGeFUNXaXcoOEDfRgotNeCUehFHueo0Noog7cRmmTLIWbagl0kwFJsH1vGxveeoa9L9dOKzU8M&X-Amz-Signature=d058c385b84bcff49fb512a95a1f2455104ad30e3bf6548abc22d215924ccc50&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=7bbd1dd5b9590700&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZXOIL6VX%2F20261216%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261216T054521Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEMv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIGFdLf3sj1EbwtHcg96B4dbzfojSXu%2F2cHsNFXmazCoEAiEAw3R3aYdq470PI%2FP08u2iKsJYvP5DdG4cXw6gsyitNF0qiAQIlP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDNBb%2FbJcKFO6HlkCSCrcAwnYkOS1k0b6DH0cRnUmUSyjzfYK1IRVNOIzNtaJSkJLnl%2BUPmVLdxh%2Bp%2FjjDgMtiJDF2yY%2FUqQ979TgeWauw2LZ3OsMbukCwf2wfQ9ZYSq3VNq5sRrrU%2BVWzx74sPfm7BlSr3n%2F0GNZ0JoY1DlVlUZQ8K9d8cgELPDDuIn%2FLi5YCxc8TWn2IaA7ozqhCIYtnHzfvnH6OQhaXhYwRGUphGEkKtNxz4QWD9v0cmb3IdE6fPtAXCPegFrcVw6kRKjvo0V2Uwc6uqmbEfEG5mDQNjki0IDrGImF8d%2F4zo4wlmHa0%2FXSoj984KMcIr%2BTnoVOm6OhuvQffAOCmoQVtnPp8EIMdc5lJnw%2BT0HjeuXLCLgaKBswUVSzcZReXuCls25sO%2BWzYrmBYFVFiOSdTsC2hM8IoR4%2BUCz9wcM%2B3HHF6uj%2FXf1BaOFYAQLsvwuR9JJdjQrfGk2klNJgVghDQNFN6%2BLNwqCPm2hT%2BKIX%2FV11Dw%2F78P%2F%2FOM97P8HgZrYunZdaXzwG9OgS44ZDP7lmW38GNgXp7heI0oWRJZP%2BeiibsGMEJ1Vne1Pb8qIZNdqLRpJ9DTSo%2F8%2F4Vd5OxJAPy3OFz009SMaZetPCFbcRg6fluD17s5f%2FpzqIR%2B0TbcNSMLD6h9kGOqUB3vuxbpHToMRJeqi4t8iX7KV0P1aHoYTHaPAUkRTzys8ujO7VavYF4tOMrMYae8JOGycmNwLYd6buBuF5p8d%2BVQWXpDa3G4Y%2Ba1%2FamoJVX03rx45vXarA6urtYc4of2NrsntX5nQZsSPeQ8b0aTEGeFUNXaXcoOEDfRgotNeCUehFHueo0Noog7cRmmTLIWbagl0kwFJsH1vGxveeoa9L9dOKzU8M&X-Amz-Signature=1b3df2944c96c05725d7a04f25ed62be250747829c9ed13781d712780a4ffac5&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=0e0fcade83863884&x-notion-source=api)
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

