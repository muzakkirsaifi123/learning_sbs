# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663ZNKJ7ZS%2F20261207%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261207T022150Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEO3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIF0880isq%2BU736vp%2FtVKmJ%2BAS%2F2FbZ9ypnS6uJqu5jyMAiBqea4i34ivnGycbGdblFcpe3jv2DU7xFlzFUHhMfonviqIBAi1%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMSm0I9QFkSYR289v0KtwDkDc4DcEvACueJVNEgNjLg6RENf5FajuhIWYUY42a4mbg62dRDwby57GzPN24mXS5QaD%2FPkQaDd34ZWngQyzkgsTVLmEUxHaYZOOKS2Mxyg7zgZiiU%2BGO%2Fp%2FC6WEUrNu6oGk9l14rcDwpoEVuf1TN0FVup36UH%2F9i61i8ZGCCdm1vh85rY4DBIWmTVTDpXlTpTm23%2BM9X1%2FVPiLqPA0%2Fr0nT2jILZwgmSo9N6I%2BQ9SK26gA%2Fs0iMNMjVKZEp8q4COi2sx2m3LJJIjoKBoAxqKgqqMmoA0W9rZYSMoxPpI3gCKWW%2B%2BnWWIOEgd1z04qwHv4wVx%2B3%2FWUTkCOUVC5pn%2B%2BhmCWScWaFTXKkrr9UOMFjvUukypZ8CnOtBPmxn%2F7j2QsLkupBxRLp2HEGVaRPoAn4SscUoTN5QkUuDsacMdOt0kz5K2uaf6sIdKQy3EP%2BZjvTsT2ha72oBvBNGQLXM0HZCiXH366q0PXSdt0llK1MYoiyXwMkxw1t87T%2FQmq3hoxaAiKgnS1YebTrpV4ap%2B%2Bets%2Bm90pE5GG3HSOnLIuIm3CKsr%2FotOQDnkGhOz93ltsV28hcxYagKhzviDexWjH4DwVkbqU%2FSbJMQNrhEgnSzezTuT%2BjdABF7apVMw6JvX2AY6pgGlUOPCGm20GveQytPckzPv7RZIsZhE8I%2BcI7715%2FDUQ%2BIIwxo6zlpSckDCdIA5LIIfzXgM%2BY2kdsrHCsANUZEsnFhraAFe6%2FEVJUX87NHqA2LMypJPJZOsBmKZJZbGKUuP9I1%2Fh6d6RJjsjMqChG8%2FQvz2XMSzw2VqYek0oCU7EuN3yZrppZkEY792yXbdegBNm9%2BtouaIwfcERtZNKAjWpdJFhiJ9&X-Amz-Signature=93f63b823e1a99417945c709eee6da9533b01474d65e4d24a345fcb443498b9d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663ZNKJ7ZS%2F20261207%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261207T022150Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEO3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIF0880isq%2BU736vp%2FtVKmJ%2BAS%2F2FbZ9ypnS6uJqu5jyMAiBqea4i34ivnGycbGdblFcpe3jv2DU7xFlzFUHhMfonviqIBAi1%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMSm0I9QFkSYR289v0KtwDkDc4DcEvACueJVNEgNjLg6RENf5FajuhIWYUY42a4mbg62dRDwby57GzPN24mXS5QaD%2FPkQaDd34ZWngQyzkgsTVLmEUxHaYZOOKS2Mxyg7zgZiiU%2BGO%2Fp%2FC6WEUrNu6oGk9l14rcDwpoEVuf1TN0FVup36UH%2F9i61i8ZGCCdm1vh85rY4DBIWmTVTDpXlTpTm23%2BM9X1%2FVPiLqPA0%2Fr0nT2jILZwgmSo9N6I%2BQ9SK26gA%2Fs0iMNMjVKZEp8q4COi2sx2m3LJJIjoKBoAxqKgqqMmoA0W9rZYSMoxPpI3gCKWW%2B%2BnWWIOEgd1z04qwHv4wVx%2B3%2FWUTkCOUVC5pn%2B%2BhmCWScWaFTXKkrr9UOMFjvUukypZ8CnOtBPmxn%2F7j2QsLkupBxRLp2HEGVaRPoAn4SscUoTN5QkUuDsacMdOt0kz5K2uaf6sIdKQy3EP%2BZjvTsT2ha72oBvBNGQLXM0HZCiXH366q0PXSdt0llK1MYoiyXwMkxw1t87T%2FQmq3hoxaAiKgnS1YebTrpV4ap%2B%2Bets%2Bm90pE5GG3HSOnLIuIm3CKsr%2FotOQDnkGhOz93ltsV28hcxYagKhzviDexWjH4DwVkbqU%2FSbJMQNrhEgnSzezTuT%2BjdABF7apVMw6JvX2AY6pgGlUOPCGm20GveQytPckzPv7RZIsZhE8I%2BcI7715%2FDUQ%2BIIwxo6zlpSckDCdIA5LIIfzXgM%2BY2kdsrHCsANUZEsnFhraAFe6%2FEVJUX87NHqA2LMypJPJZOsBmKZJZbGKUuP9I1%2Fh6d6RJjsjMqChG8%2FQvz2XMSzw2VqYek0oCU7EuN3yZrppZkEY792yXbdegBNm9%2BtouaIwfcERtZNKAjWpdJFhiJ9&X-Amz-Signature=2fcd3aad89e1ea099d43cc1690c9d24a7b1a941ba644e477f0d62551771899d9&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

