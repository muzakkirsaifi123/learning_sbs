# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46647OEVI5C%2F20261225%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261225T100225Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKX%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQCx4XxUtpMuPAHNcMW49dYm4VoGGsOWTFaOYgDNH7nPGgIhAOln2ly%2BzwhFXIBuGNd3mU%2FecQo2HyRCNbi2yeiOIHocKo4ECG4QABoMNjM3NDIzMTgzODA1IgwAa90qZpHU69QCmhIq6wPqAf03PoquXh39Sy1RS9%2Bvpl7aUy2xziMP1WzdP3jXBVv%2FnBv5DdfjwjxagPsXxCDg3Ab7S9kryqnWZEdMB5uwTNS13cjPRgTXiSu5AHiWm7atf83RW2GgUz%2BqvbbGjIWsfNwettkeEYQgjcG6eJmDjl7zAWrnk4fRkaMizT7TyV4zWPl21gKwCCI7TYmm0PIfW3HbIU6yyqxW1Hx5p5DlJTJQZQs2j4GM1JcsopuTpHP1sFDmDTH0u6%2B4exiquyhIqGyt4tbt%2BGkATX7FpLZ9qojaZ%2Bu6Yt0Ab8wlFFIZ4dWiBcQEMfL9gojfS9WVT%2FyDkkC3tqofIhkr8QqWS%2BxADHQgjTRGWybKh9zuGq5yxOrV%2BoP5FHkc736FTeIcAy93ZkMFFlIN6Ukopx2OQb%2BgIsbwdGsnW1kSIXDeQWVQeQL3VnYclCEgdBmX1FaXwc5RViHhyFWNggeswB6zufKedMiRWcGcI9lPzVXkfrToUh%2BR571tFCiwQoyQ1gBHRDWvVcm8rI9Z2%2FIRD8WF5IkACDmUC58K5zMvWwVToVneAd8qBC9ctiUOBhfUwFpfRC0Po4NxQcfDK1bRPXmGSBST4nIZlMkBQ3HZXpYg5bbcV5CIEVJWrIOEReaZ%2BcNQn7fBfedyfUTFR93yGDCU7rfZBjqVAbd8tPwfCkZjngfzI1nHmiAj6V8F5Z7O05cBH405HXoqBppJ3RZma0mXJ02iU1Ku2mHjnm2Y3D9iAv%2F8BLhPZJL83nHC1NEC%2Fpr7ygqBFFlsW%2FLUDTHDNJTBMp22AMz%2FiKiy74ZAN2%2Fd1ih%2B%2FiDkybgwbUyA3vqwHk%2BNPZPgDGJVu0K7pueeAl9a3P1js%2FdENV%2FBuUNA&X-Amz-Signature=856725c97d25cf90d46d496046a095eb0ac9c9b8de31ed7df9b937f959c2e25d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=c97aae950c1d2a19&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46647OEVI5C%2F20261225%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261225T100225Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKX%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQCx4XxUtpMuPAHNcMW49dYm4VoGGsOWTFaOYgDNH7nPGgIhAOln2ly%2BzwhFXIBuGNd3mU%2FecQo2HyRCNbi2yeiOIHocKo4ECG4QABoMNjM3NDIzMTgzODA1IgwAa90qZpHU69QCmhIq6wPqAf03PoquXh39Sy1RS9%2Bvpl7aUy2xziMP1WzdP3jXBVv%2FnBv5DdfjwjxagPsXxCDg3Ab7S9kryqnWZEdMB5uwTNS13cjPRgTXiSu5AHiWm7atf83RW2GgUz%2BqvbbGjIWsfNwettkeEYQgjcG6eJmDjl7zAWrnk4fRkaMizT7TyV4zWPl21gKwCCI7TYmm0PIfW3HbIU6yyqxW1Hx5p5DlJTJQZQs2j4GM1JcsopuTpHP1sFDmDTH0u6%2B4exiquyhIqGyt4tbt%2BGkATX7FpLZ9qojaZ%2Bu6Yt0Ab8wlFFIZ4dWiBcQEMfL9gojfS9WVT%2FyDkkC3tqofIhkr8QqWS%2BxADHQgjTRGWybKh9zuGq5yxOrV%2BoP5FHkc736FTeIcAy93ZkMFFlIN6Ukopx2OQb%2BgIsbwdGsnW1kSIXDeQWVQeQL3VnYclCEgdBmX1FaXwc5RViHhyFWNggeswB6zufKedMiRWcGcI9lPzVXkfrToUh%2BR571tFCiwQoyQ1gBHRDWvVcm8rI9Z2%2FIRD8WF5IkACDmUC58K5zMvWwVToVneAd8qBC9ctiUOBhfUwFpfRC0Po4NxQcfDK1bRPXmGSBST4nIZlMkBQ3HZXpYg5bbcV5CIEVJWrIOEReaZ%2BcNQn7fBfedyfUTFR93yGDCU7rfZBjqVAbd8tPwfCkZjngfzI1nHmiAj6V8F5Z7O05cBH405HXoqBppJ3RZma0mXJ02iU1Ku2mHjnm2Y3D9iAv%2F8BLhPZJL83nHC1NEC%2Fpr7ygqBFFlsW%2FLUDTHDNJTBMp22AMz%2FiKiy74ZAN2%2Fd1ih%2B%2FiDkybgwbUyA3vqwHk%2BNPZPgDGJVu0K7pueeAl9a3P1js%2FdENV%2FBuUNA&X-Amz-Signature=4acd18c34a885988a130c323b4fe5dca32951f3e82827498633077a0f87db101&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=98fd5b13d85ee71f&x-notion-source=api)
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

