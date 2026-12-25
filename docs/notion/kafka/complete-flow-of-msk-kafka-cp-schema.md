# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666DCFKPZI%2F20261225%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261225T183241Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQChjpOXLMkmMmjyMF7xsvCBbJ9zJmaNlfeByxyIVu5%2FFAIhANMSGwi5iXfeoBsw1eWfSfFouQvnHbcOjiAjMCv6coI4Ko4ECHkQABoMNjM3NDIzMTgzODA1IgzahSDaOBiFdAwQDUsq6wMbq9iMAhq5gk%2FTpli6X5tA4rs4V5OdYalUIR7gFze4pIQSOBUVs4538%2FED4MaFYpUNoilIGiS6vd75mxHe6w06S%2F%2B6kNIcIpW112V8GLR7b7HhGG5XXM1Za3Ic6FwcmYQHkGuilONUFlFn4hiUUEGqhYUBUi%2FPOvW6a%2FQI2jAPO2kuc6siQFnIZHHMZLrjT0NEYmqvVLEMKstRb7SEk9ifyiOIzo3jCa%2FFNMj5YTlRlXw%2BvFvI4Nkm%2BTFLAWNkkYYcXLZ4JPZ94GVOQEoMHMLuSX6%2FBRuMom0l3Qrpfeh2B8guRDCa0mPajDsvoeanxyFmVGZp%2FgyA56EJyKX2mCcJjQzud54wnuPtN8haGWX4nPSuwI1rjWNG%2FSphxlxnrvjMj%2FJKofROP8975NWoTb51GuJ2d%2FJzkIJtNPWRYFLMYgDf0GOlSzty3YcjsioYcBqF6RCGpG95fVeXbxBCP80NVCvgVLWn5EjoNgmsOftbseb8a8ACWXgH%2FLODSfSZZnKRfnenXnSqKqW1JgyzlRyC1coLvpbY98ooaZdIj777lq14qmr9l5Y%2BLY2p7mDjdNTBBVmYhDvy%2BFBx48aaQ9OoyMtPDx3P1UMy8AZXmRfDSdc2TaDjvtf1Tsi8iaiZPquw3nHKsnWPb40EBTDyrbrZBjqVAZz%2BDsYSTij4gg1bOHA%2Fg34dzRK9B0al%2BN4VvWUE8EmqAEQCJSp0wI1CSpjGJ4zw7kPBGZiL6mz9ns5olxA%2BnzoKgUH%2FrAvhDIHSfNgjzzhkUO%2BMX9zr2QPlOM00XbllC3iMfnPGxvTSBTnBmdutPDaZtFPuuowKMMRRhbISFYhjwoyy9Hyojdqt53R1RO1Z5dchAzqQ&X-Amz-Signature=39576b626063ed36937080e277cd7c77865cfbedc9f4388723b054a4c67ac9eb&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=1f3ff51b16c47c68&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666DCFKPZI%2F20261225%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261225T183241Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQChjpOXLMkmMmjyMF7xsvCBbJ9zJmaNlfeByxyIVu5%2FFAIhANMSGwi5iXfeoBsw1eWfSfFouQvnHbcOjiAjMCv6coI4Ko4ECHkQABoMNjM3NDIzMTgzODA1IgzahSDaOBiFdAwQDUsq6wMbq9iMAhq5gk%2FTpli6X5tA4rs4V5OdYalUIR7gFze4pIQSOBUVs4538%2FED4MaFYpUNoilIGiS6vd75mxHe6w06S%2F%2B6kNIcIpW112V8GLR7b7HhGG5XXM1Za3Ic6FwcmYQHkGuilONUFlFn4hiUUEGqhYUBUi%2FPOvW6a%2FQI2jAPO2kuc6siQFnIZHHMZLrjT0NEYmqvVLEMKstRb7SEk9ifyiOIzo3jCa%2FFNMj5YTlRlXw%2BvFvI4Nkm%2BTFLAWNkkYYcXLZ4JPZ94GVOQEoMHMLuSX6%2FBRuMom0l3Qrpfeh2B8guRDCa0mPajDsvoeanxyFmVGZp%2FgyA56EJyKX2mCcJjQzud54wnuPtN8haGWX4nPSuwI1rjWNG%2FSphxlxnrvjMj%2FJKofROP8975NWoTb51GuJ2d%2FJzkIJtNPWRYFLMYgDf0GOlSzty3YcjsioYcBqF6RCGpG95fVeXbxBCP80NVCvgVLWn5EjoNgmsOftbseb8a8ACWXgH%2FLODSfSZZnKRfnenXnSqKqW1JgyzlRyC1coLvpbY98ooaZdIj777lq14qmr9l5Y%2BLY2p7mDjdNTBBVmYhDvy%2BFBx48aaQ9OoyMtPDx3P1UMy8AZXmRfDSdc2TaDjvtf1Tsi8iaiZPquw3nHKsnWPb40EBTDyrbrZBjqVAZz%2BDsYSTij4gg1bOHA%2Fg34dzRK9B0al%2BN4VvWUE8EmqAEQCJSp0wI1CSpjGJ4zw7kPBGZiL6mz9ns5olxA%2BnzoKgUH%2FrAvhDIHSfNgjzzhkUO%2BMX9zr2QPlOM00XbllC3iMfnPGxvTSBTnBmdutPDaZtFPuuowKMMRRhbISFYhjwoyy9Hyojdqt53R1RO1Z5dchAzqQ&X-Amz-Signature=e57aab0b580e3c2b9e5722f9c471d4b20b597cdb232e85443e668d18f6fd0b2b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=7ff9009130f94dfa&x-notion-source=api)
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

