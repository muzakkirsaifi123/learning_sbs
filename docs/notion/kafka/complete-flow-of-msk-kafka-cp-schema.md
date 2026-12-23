# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QFLP3IOA%2F20261223%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261223T052920Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHUaCXVzLXdlc3QtMiJGMEQCIG7Mg7%2BCV4Gd0hsKWuvzD6hgCzbhGtxI%2FxP2S%2F4f0PdaAiAMQ1Sll8WyHHJl%2FOWhy7jffP6tPK5xtbG13k%2FjgPuzmCqOBAg%2BEAAaDDYzNzQyMzE4MzgwNSIM3l3DLT9S3SjorsQYKusDDsHa%2BvjXzRJyGvRXXbOBAUWVaQX1EkFVnfwXn8%2FaAFtW4bxmNulS72ofWV2sxjIjXRhzjA4AtDKdAA0AWNM3HWmlzQ7MbFAtDnlHBsIAwwtSuF%2Be08khPstFI86st4JgLDOxWAKVFPRap8EK2uw9wbFQoiQI0lm4kQ%2FYzy%2FY%2BD7NT4xGShqJSq5MIfb8HK8XahyEF7Sp18uAYaRMaC3FGt2gAAWf37AwbaCa24hgfmbXFuzigioNja7oefjjy74mscFECqbaQuLpsJC8HS8ddqnGNF0DGcQs%2FvOHhRBnkZFrk5fsfDhu44DZc54fJ2YXrSXubnacWEk7MuCQ4oocjeRU6JVtM5Z5la1%2BhHlDPIOIPYOSDVbZG7kWCU2KgzamiVSE%2BnwaM3eiSF%2FgOzSf1GNpnu1m3nUidlyFdTxoV89D5mo2Uq8XoT0JbYqkkqQvecX5smirWJi5lkcml6K0PfgNchxuAL0Iakigf8DLW9QC1jg5ZyLEG2kYgVx2Cue7U4kneX7J7yGfjF8TfOLMvOUlKA9396aVk3Cfc1qXaq%2FQL1WS84TRDepyh7SvGvqDGS2lCRLVXdPBe6U03AUNsLESXoKxg6oYZgdwq%2Bz9oMsnX2AEdaHblX171ZgWzCL5Ls1IDTo7P%2B%2FsxxYwxKKt2QY6lwEts%2Bs0SeQ3spEYo9TKU8ooFYkC%2F6kRAIkgSZ5vA9SeknzI%2B%2BYIV8SBLbH4ahY1ed5o4l2Q9RhZFfsuYNko%2B0W3LtmoLWB%2BYzGJdUDqzhxZ1oaPTvnspq93qc%2BhW6ovjMQNZ9xwUBZqypoV5CZWXxYneNzsVQ9AMnMU2RMeiPL7NTIRBhTOX6QcdMNlbm8zql76fLdnDpe0&X-Amz-Signature=be3110c5c1ed8148cdd856067c022bbba898cc042f1c58e9a2712ea5754516d2&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=e06d96fb8086f2d1&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QFLP3IOA%2F20261223%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261223T052920Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHUaCXVzLXdlc3QtMiJGMEQCIG7Mg7%2BCV4Gd0hsKWuvzD6hgCzbhGtxI%2FxP2S%2F4f0PdaAiAMQ1Sll8WyHHJl%2FOWhy7jffP6tPK5xtbG13k%2FjgPuzmCqOBAg%2BEAAaDDYzNzQyMzE4MzgwNSIM3l3DLT9S3SjorsQYKusDDsHa%2BvjXzRJyGvRXXbOBAUWVaQX1EkFVnfwXn8%2FaAFtW4bxmNulS72ofWV2sxjIjXRhzjA4AtDKdAA0AWNM3HWmlzQ7MbFAtDnlHBsIAwwtSuF%2Be08khPstFI86st4JgLDOxWAKVFPRap8EK2uw9wbFQoiQI0lm4kQ%2FYzy%2FY%2BD7NT4xGShqJSq5MIfb8HK8XahyEF7Sp18uAYaRMaC3FGt2gAAWf37AwbaCa24hgfmbXFuzigioNja7oefjjy74mscFECqbaQuLpsJC8HS8ddqnGNF0DGcQs%2FvOHhRBnkZFrk5fsfDhu44DZc54fJ2YXrSXubnacWEk7MuCQ4oocjeRU6JVtM5Z5la1%2BhHlDPIOIPYOSDVbZG7kWCU2KgzamiVSE%2BnwaM3eiSF%2FgOzSf1GNpnu1m3nUidlyFdTxoV89D5mo2Uq8XoT0JbYqkkqQvecX5smirWJi5lkcml6K0PfgNchxuAL0Iakigf8DLW9QC1jg5ZyLEG2kYgVx2Cue7U4kneX7J7yGfjF8TfOLMvOUlKA9396aVk3Cfc1qXaq%2FQL1WS84TRDepyh7SvGvqDGS2lCRLVXdPBe6U03AUNsLESXoKxg6oYZgdwq%2Bz9oMsnX2AEdaHblX171ZgWzCL5Ls1IDTo7P%2B%2FsxxYwxKKt2QY6lwEts%2Bs0SeQ3spEYo9TKU8ooFYkC%2F6kRAIkgSZ5vA9SeknzI%2B%2BYIV8SBLbH4ahY1ed5o4l2Q9RhZFfsuYNko%2B0W3LtmoLWB%2BYzGJdUDqzhxZ1oaPTvnspq93qc%2BhW6ovjMQNZ9xwUBZqypoV5CZWXxYneNzsVQ9AMnMU2RMeiPL7NTIRBhTOX6QcdMNlbm8zql76fLdnDpe0&X-Amz-Signature=63fbfd920900dce0d41082ae4aebeba50e5630ede103a24abd7b152b5eb0e65e&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=21a10d7f1f6195d1&x-notion-source=api)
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

