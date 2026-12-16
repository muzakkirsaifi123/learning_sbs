# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SOLKAO62%2F20261216%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261216T165455Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCrhdO0cJMejL2EO6AlbSWfVU89LsRdSYOmw6VjRRSNbwIga9pR6XE%2F4QuUkijd8H%2FOZ4isRSryvsqRdShcXu9ZAl8qiAQIn%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDBqEB991Fc5o0FoMKyrcA80zQxnkbwSATNQSkeV4bLJI%2Bsggdp9c0hKz3tm6mkUI5LYfPpnWl5vOw8GVwLKYLrJ0rb5zjZlcBn6ljINEuPLWJ2yk%2FXbuCNnv%2FQ%2BPxajBRFT0UFGKitT10AAEY5YLWaMHGiXaH%2BU58qEGXaUpO8VolzeNBse44KkN3E%2BkxP7SoHpaNXAYGZ3qbTtSyeF2o%2FQFpUwayfYsY%2Fme6lW%2BZ86e4fmW6pZ%2FUN7ieLZRq5lo1BPL%2BRQhIuNpU%2BiSBzDEUczcx6qrpHwlNyqUXotMiaZdIyghZUcpiCCQR2V0gTBXuinKIx0buqsRozWr7Sgv80b80G%2F37CYjx7fWRnCRYdpEPVWLF4ywdBLQ81sIj%2FBd9qj8nK9IBH59u3DmuAH%2FfOS0ypdn2J50CaqLv8MUBBiywKUsS%2BP0gewX9NZk1jgUZzlGQJ4ICbVoT4CfwvSzDQgIsAPPR7ukS%2BDcDA3%2F9tDCIC9aCn6bxHtf%2F0vEwsshxaAwP5jj%2BXGic5KFgp9tkvkjcAQYtPP2tle8yDN%2Fp3YuLehhcmyNvwr%2B%2ByjkEx9V2sv67MaMXgnzKtEq6JC4BCc0z2ybeIgR9UuDvrpJ9KzZK09OtGJ49c2%2FxRGjYwBe7Gy3cwWtAoi6prlaMODNitkGOqUBn4xWp%2FZKrNCIDEnvVwAAZG96rVQlyqO%2FXzKOfLOeAefvoWrfgsi7uuonxlEYWhJb6v%2BO%2Bi2xymnqhmI8x8Bj5Zg9Hd7eds3454q3O%2F%2B%2B1hNpoFkhNhTg0SOTDfdCA1bsU%2FkJeNFFuYEUL2AH5Rj1Nk9L7cKomftDHKIE1PhLfLAWyET%2FDjUfKjMXMaduqvTXlQl6TjJSq2iE7dmclIaxQh1p37cI&X-Amz-Signature=51653bc771e7ea62bddd094cf202ebfa206c14cfa3701d4ab9a1278a5cd656ec&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=4d728a122c293452&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466SOLKAO62%2F20261216%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261216T165455Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCrhdO0cJMejL2EO6AlbSWfVU89LsRdSYOmw6VjRRSNbwIga9pR6XE%2F4QuUkijd8H%2FOZ4isRSryvsqRdShcXu9ZAl8qiAQIn%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDBqEB991Fc5o0FoMKyrcA80zQxnkbwSATNQSkeV4bLJI%2Bsggdp9c0hKz3tm6mkUI5LYfPpnWl5vOw8GVwLKYLrJ0rb5zjZlcBn6ljINEuPLWJ2yk%2FXbuCNnv%2FQ%2BPxajBRFT0UFGKitT10AAEY5YLWaMHGiXaH%2BU58qEGXaUpO8VolzeNBse44KkN3E%2BkxP7SoHpaNXAYGZ3qbTtSyeF2o%2FQFpUwayfYsY%2Fme6lW%2BZ86e4fmW6pZ%2FUN7ieLZRq5lo1BPL%2BRQhIuNpU%2BiSBzDEUczcx6qrpHwlNyqUXotMiaZdIyghZUcpiCCQR2V0gTBXuinKIx0buqsRozWr7Sgv80b80G%2F37CYjx7fWRnCRYdpEPVWLF4ywdBLQ81sIj%2FBd9qj8nK9IBH59u3DmuAH%2FfOS0ypdn2J50CaqLv8MUBBiywKUsS%2BP0gewX9NZk1jgUZzlGQJ4ICbVoT4CfwvSzDQgIsAPPR7ukS%2BDcDA3%2F9tDCIC9aCn6bxHtf%2F0vEwsshxaAwP5jj%2BXGic5KFgp9tkvkjcAQYtPP2tle8yDN%2Fp3YuLehhcmyNvwr%2B%2ByjkEx9V2sv67MaMXgnzKtEq6JC4BCc0z2ybeIgR9UuDvrpJ9KzZK09OtGJ49c2%2FxRGjYwBe7Gy3cwWtAoi6prlaMODNitkGOqUBn4xWp%2FZKrNCIDEnvVwAAZG96rVQlyqO%2FXzKOfLOeAefvoWrfgsi7uuonxlEYWhJb6v%2BO%2Bi2xymnqhmI8x8Bj5Zg9Hd7eds3454q3O%2F%2B%2B1hNpoFkhNhTg0SOTDfdCA1bsU%2FkJeNFFuYEUL2AH5Rj1Nk9L7cKomftDHKIE1PhLfLAWyET%2FDjUfKjMXMaduqvTXlQl6TjJSq2iE7dmclIaxQh1p37cI&X-Amz-Signature=bd0204e5b45c0eed15eb94ac396b2e67a0f63802454f519b0e37b61241aaeb90&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=f18e73c9d0f568cd&x-notion-source=api)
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

