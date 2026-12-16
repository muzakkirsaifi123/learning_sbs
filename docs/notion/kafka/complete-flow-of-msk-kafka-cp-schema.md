# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YFDPCCKD%2F20261216%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261216T235304Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEN%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIH%2BSvXm2XQgRU71Fyjf7RV%2B4%2FrtuAFg4Sfdq%2FZWgW2KHAiEA58OQpTzdp%2BsoiYyKygV2d%2FduZLGgITpRt092ZoFVU8AqiAQIqP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDGj9BzfJ78DN%2BxKdrircAzLq0cF3H8dumGuhSsg4sCavDML%2FO8iGH34YORdTnoD%2B5hlZ83OHixeMN4%2BoXsHr%2B%2Bx5HgqvKiHAMgAWzGH3peq5TVNJQSD3wmxGgaUgcg18sfa%2B4S0hi7I1sj%2B53wF5bEbSI2X4mg0PAowdc%2BHW2xtjwYWkbBsAYPGv%2Fx7IOVCm7c2o2Hgv414JfRsSCgJUDrxOwNBJEkkAZIfJxpN%2BuBnTAZ%2FCl%2FOaPAYmg%2B%2BG1QW0jnnCGP0IIaxlrrv%2BiVWsJtu1QClmgETT3IP69Amf7Q61e%2FhfjQbwsgngJEDqiprMDqRqpGNcc98SgFlsUWfEtFiSSNukaHMxr%2FN19CoRbz2L1OiTvanDUaZ1abvybdLaqthtM2iNJFnj%2FCQgLqNKQa0atrbcQeCMGXsFlQw2oTFYSlUI6yDh5Jd1%2FOMf5yC19hOwAVIlx%2Bd%2F7woP3G2erkZH0E2KzZrUM2WVCLwHxYGPENyl1%2FylBSTD%2BED9INa13OGZG%2BpriiX4%2F2j%2Frpk3svgTI2ZfzKCNd1s3aCj6iNGtlmlSObcZv9I47r8R%2FWRWhyNjG9bRDhYEL8x%2B6gxDO1jWxnrIOv50EQkHewdvudCNNAX1LKcWHZSDZa3AjFpulALMJgoKD3IyQejgMKGpjNkGOqUBqW9PaLxmcauJGIr9zoZbdRrNrns%2BvhU%2FrBR1JkEyYvzLNo%2BcYXliQyhZIRqnfxMQXXGFaPenOlzkUpZRkoKnOpv4zV9PTHvnfOqXgQpYT1yOoBM7EkzLG47%2FZoOC6G9eJrvqdJ%2BJK9uDNPafiOID5NzovI9wmctolEOzTXtebP%2Fj3p7qRFnqykBPJ5bmJuTqC3xezash2rWP9yoifI6dCzMfc%2BXh&X-Amz-Signature=1bccaec3c9cccb436827e5a0a5ae679f32056e3907e657a7637675ea43cab92f&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=35e6993bf5116afa&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466YFDPCCKD%2F20261216%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261216T235304Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEN%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIH%2BSvXm2XQgRU71Fyjf7RV%2B4%2FrtuAFg4Sfdq%2FZWgW2KHAiEA58OQpTzdp%2BsoiYyKygV2d%2FduZLGgITpRt092ZoFVU8AqiAQIqP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDGj9BzfJ78DN%2BxKdrircAzLq0cF3H8dumGuhSsg4sCavDML%2FO8iGH34YORdTnoD%2B5hlZ83OHixeMN4%2BoXsHr%2B%2Bx5HgqvKiHAMgAWzGH3peq5TVNJQSD3wmxGgaUgcg18sfa%2B4S0hi7I1sj%2B53wF5bEbSI2X4mg0PAowdc%2BHW2xtjwYWkbBsAYPGv%2Fx7IOVCm7c2o2Hgv414JfRsSCgJUDrxOwNBJEkkAZIfJxpN%2BuBnTAZ%2FCl%2FOaPAYmg%2B%2BG1QW0jnnCGP0IIaxlrrv%2BiVWsJtu1QClmgETT3IP69Amf7Q61e%2FhfjQbwsgngJEDqiprMDqRqpGNcc98SgFlsUWfEtFiSSNukaHMxr%2FN19CoRbz2L1OiTvanDUaZ1abvybdLaqthtM2iNJFnj%2FCQgLqNKQa0atrbcQeCMGXsFlQw2oTFYSlUI6yDh5Jd1%2FOMf5yC19hOwAVIlx%2Bd%2F7woP3G2erkZH0E2KzZrUM2WVCLwHxYGPENyl1%2FylBSTD%2BED9INa13OGZG%2BpriiX4%2F2j%2Frpk3svgTI2ZfzKCNd1s3aCj6iNGtlmlSObcZv9I47r8R%2FWRWhyNjG9bRDhYEL8x%2B6gxDO1jWxnrIOv50EQkHewdvudCNNAX1LKcWHZSDZa3AjFpulALMJgoKD3IyQejgMKGpjNkGOqUBqW9PaLxmcauJGIr9zoZbdRrNrns%2BvhU%2FrBR1JkEyYvzLNo%2BcYXliQyhZIRqnfxMQXXGFaPenOlzkUpZRkoKnOpv4zV9PTHvnfOqXgQpYT1yOoBM7EkzLG47%2FZoOC6G9eJrvqdJ%2BJK9uDNPafiOID5NzovI9wmctolEOzTXtebP%2Fj3p7qRFnqykBPJ5bmJuTqC3xezash2rWP9yoifI6dCzMfc%2BXh&X-Amz-Signature=1cfc5d5ae9a908e4a35eaa922b1977117d065d2760eeb76fdf291d9dfe5b06e8&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=5b40cdbe4ed86bd7&x-notion-source=api)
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

