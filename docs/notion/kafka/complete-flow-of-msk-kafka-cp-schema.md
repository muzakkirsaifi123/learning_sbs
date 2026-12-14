# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4662DJUFH64%2F20261214%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261214T131953Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKX%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQDAclDeN1x1PCBJehVUvuoSizlA3x4GEr0YkRNwq17a4AIhALJ4vrDS0WP7VF9iS%2FrFd5Zvu8ID8ACN%2Bz%2BNkjZb3BXaKv8DCG0QABoMNjM3NDIzMTgzODA1IgyLOtSAXGsczWckoy8q3AOIBpAUcPbAtr4Y1M2kRdaqGJ3nVUSzRCgb%2BFiGwyIxhE6KAfPFMyo8cm8OpzqYRG7wzHAZDVV%2B5u%2Bi2ji9sXaeUWzFNUxvjTIYmrI76bKjLT%2FpZr1rxpOoZprqDlnvX5dTzEhPieimNbSYXpYDUp8Tf%2B9259nHmvCKqlTHLL%2BJ6Y2%2B0ByRVkMXnGabkkG7vp%2BJ7I0lgoDDl4NHdf9Kuj9ZnPncw1RmcAEHOY1s6%2FdrGz%2FjA9Sf9a37XHUjp5xFnOr1VqUSmo%2BhBVILAXyk6Fuuo37OMXrW2h3NZiQllVZga24ng%2FYnOj8mQse3%2BuGKV8vLLvlzxppKi6ElOQxvFFsFv1pSwgWmt2NVEVbs51iOzc0Tw0tsH1LYP2ktZoqzmLTSMBniBpKyRWhRpB%2FXZzyYlZNzR%2Bn3VI7DiuH9spDzWCyxM871j%2FVooguVvM9aEyv%2FnCgO1O7MA%2FQjkoavx2mXwjNUzmAvLCvX3Mg3wttApwGUQfli5ELh0Ae7WDH3y%2B%2Br8aZCBrwiY4pw4jKjCGn5nmxabo5BuJRhyTI52XBn6KAP3TtsaJ3IBOG5TOWy6xToqWVmEt8ribQ2RmkEnyCGULOEZv%2BnpB%2FTvVdD58YHgMSboCVn8p3D6kOBYzD9yv%2FYBjqkAbZugPjNp1uQsHVjgg%2B23DhcF1eWI4WzkgSyZoVr%2BVrKCpXIVVhnWPZCcDVUiMQd94zf2EeVkWJRAtxRPKQBjBVqQOhbRr5E4rqA%2Bwe4SJmf9ifMzB3XZXiAPS8SFsnrtaUW0qdXUEtfZ2s1Nt%2BivrDMeqLyw1fSLYNcvzQ74g7iYmK9m82ueF90fT6nXJ2HruIJmi0j0kEdZGRx2ggU1MkxDutS&X-Amz-Signature=a970fde2004606911d544199417aabc9bd53429906f193027a86eca0a9e1547b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=d7b97c1763d8209a&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4662DJUFH64%2F20261214%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261214T131953Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKX%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQDAclDeN1x1PCBJehVUvuoSizlA3x4GEr0YkRNwq17a4AIhALJ4vrDS0WP7VF9iS%2FrFd5Zvu8ID8ACN%2Bz%2BNkjZb3BXaKv8DCG0QABoMNjM3NDIzMTgzODA1IgyLOtSAXGsczWckoy8q3AOIBpAUcPbAtr4Y1M2kRdaqGJ3nVUSzRCgb%2BFiGwyIxhE6KAfPFMyo8cm8OpzqYRG7wzHAZDVV%2B5u%2Bi2ji9sXaeUWzFNUxvjTIYmrI76bKjLT%2FpZr1rxpOoZprqDlnvX5dTzEhPieimNbSYXpYDUp8Tf%2B9259nHmvCKqlTHLL%2BJ6Y2%2B0ByRVkMXnGabkkG7vp%2BJ7I0lgoDDl4NHdf9Kuj9ZnPncw1RmcAEHOY1s6%2FdrGz%2FjA9Sf9a37XHUjp5xFnOr1VqUSmo%2BhBVILAXyk6Fuuo37OMXrW2h3NZiQllVZga24ng%2FYnOj8mQse3%2BuGKV8vLLvlzxppKi6ElOQxvFFsFv1pSwgWmt2NVEVbs51iOzc0Tw0tsH1LYP2ktZoqzmLTSMBniBpKyRWhRpB%2FXZzyYlZNzR%2Bn3VI7DiuH9spDzWCyxM871j%2FVooguVvM9aEyv%2FnCgO1O7MA%2FQjkoavx2mXwjNUzmAvLCvX3Mg3wttApwGUQfli5ELh0Ae7WDH3y%2B%2Br8aZCBrwiY4pw4jKjCGn5nmxabo5BuJRhyTI52XBn6KAP3TtsaJ3IBOG5TOWy6xToqWVmEt8ribQ2RmkEnyCGULOEZv%2BnpB%2FTvVdD58YHgMSboCVn8p3D6kOBYzD9yv%2FYBjqkAbZugPjNp1uQsHVjgg%2B23DhcF1eWI4WzkgSyZoVr%2BVrKCpXIVVhnWPZCcDVUiMQd94zf2EeVkWJRAtxRPKQBjBVqQOhbRr5E4rqA%2Bwe4SJmf9ifMzB3XZXiAPS8SFsnrtaUW0qdXUEtfZ2s1Nt%2BivrDMeqLyw1fSLYNcvzQ74g7iYmK9m82ueF90fT6nXJ2HruIJmi0j0kEdZGRx2ggU1MkxDutS&X-Amz-Signature=a37ac16e6db56e60408cd9a86a941817b3e0aceaceeac70f34c3c08d97d74b4a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=dd001c4bfcfd21eb&x-notion-source=api)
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

