# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46656WE5FGO%2F20270101%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270101T232512Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEF0aCXVzLXdlc3QtMiJHMEUCIQDVi%2FQUhBZ14vBVsNEsYlyxIxkBoNuSTx0ZF9J8tid4kwIgbEJuh%2BkZCF5DY0ObMGkOJ2jKWxanfuZPyKkWEru%2F8dYqjgQIJRAAGgw2Mzc0MjMxODM4MDUiDLaT%2F9n73P9iMcCfjCrrAyHYl4d2ZCGN2nkmM6LdJ3DNUI149nJBKgLrTnMDtdU4qEKWbRBJ7s1mokF52ugLnsDdwXbnYomxYJI2Dh6iNGByC4komMSV5ej%2FepoIiVhHvNMp4Bz9wqKCXfjAlJ%2F9Yn64h1OjGLkF47n1j7SPhwOHyzW37P4EsskmbbxadQxslYvQ6esIxzgWFu3wXo6euZjuQS1Sy5Vuxv6eFHCz7sDaDiUPIgssxgjCMW6jYo6bSBNHoUSkxXDwTJz%2B3pyFl7XN%2BCwdQyB7eKfiHX8LSSt16FDI%2BFOnuJpNRrh9NDpNHJW8r38szPlXK2SI6kVBGVWLfHv9SxRgkh9cUzhcCVVo8TLvoSCmiNWVkHv0qMuydpDoGXA4X9Aq%2FqNcvqBmoEizvqJzZXhptuKXyXZoErgY5X0giXqaO6up4iaLYX1xHat6PB9dFBsh7fIV6BFtoQEC5PjyQHmXbNu9A4j1Wn8kitgNGwsSHSPrzLguh%2FQ%2FjDdqFBtJ60tx30m%2FE4bNmc3VAtyju%2Bbpq4ozq2LClhbdRb0NMiX%2BSEiy95sUaH7p1vDDZZUIPwJFmUhK4gxwuBrbdWI3lJ3TkDXxrHRIv4A%2FimNT64azW%2FN%2BhPSB%2FP2vRnu9VQRd0oQbN4aFTzeq6MWWnp%2B6K7f%2Fh4I%2FMOeb4NkGOpYBgDa9cgVVOgKMLGd58yp7dP5ol1hPBcphWU5NrcXRNF%2BkD4s%2F3GOZHIQl8aUEXG16Y3CGCKzVVBFXG2fZvuYOs5IJJSyxqkmHduQ%2BMer%2BCDH7ZMMbjnbQxyUqEHwSFXe2%2BztRSUZd4Vw3PBkhRjJZqMrsWQ8ju2c0fJU3OwvbDLG0f5GonEoLf7Uofj2KcOEHOU5YRE2R&X-Amz-Signature=ee006f9a29c3c5de3c4d647ae6be86bf36b5e1f50cf7ef8d42bce92f018b0bea&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=f3ada64590a79e29&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46656WE5FGO%2F20270101%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270101T232512Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEF0aCXVzLXdlc3QtMiJHMEUCIQDVi%2FQUhBZ14vBVsNEsYlyxIxkBoNuSTx0ZF9J8tid4kwIgbEJuh%2BkZCF5DY0ObMGkOJ2jKWxanfuZPyKkWEru%2F8dYqjgQIJRAAGgw2Mzc0MjMxODM4MDUiDLaT%2F9n73P9iMcCfjCrrAyHYl4d2ZCGN2nkmM6LdJ3DNUI149nJBKgLrTnMDtdU4qEKWbRBJ7s1mokF52ugLnsDdwXbnYomxYJI2Dh6iNGByC4komMSV5ej%2FepoIiVhHvNMp4Bz9wqKCXfjAlJ%2F9Yn64h1OjGLkF47n1j7SPhwOHyzW37P4EsskmbbxadQxslYvQ6esIxzgWFu3wXo6euZjuQS1Sy5Vuxv6eFHCz7sDaDiUPIgssxgjCMW6jYo6bSBNHoUSkxXDwTJz%2B3pyFl7XN%2BCwdQyB7eKfiHX8LSSt16FDI%2BFOnuJpNRrh9NDpNHJW8r38szPlXK2SI6kVBGVWLfHv9SxRgkh9cUzhcCVVo8TLvoSCmiNWVkHv0qMuydpDoGXA4X9Aq%2FqNcvqBmoEizvqJzZXhptuKXyXZoErgY5X0giXqaO6up4iaLYX1xHat6PB9dFBsh7fIV6BFtoQEC5PjyQHmXbNu9A4j1Wn8kitgNGwsSHSPrzLguh%2FQ%2FjDdqFBtJ60tx30m%2FE4bNmc3VAtyju%2Bbpq4ozq2LClhbdRb0NMiX%2BSEiy95sUaH7p1vDDZZUIPwJFmUhK4gxwuBrbdWI3lJ3TkDXxrHRIv4A%2FimNT64azW%2FN%2BhPSB%2FP2vRnu9VQRd0oQbN4aFTzeq6MWWnp%2B6K7f%2Fh4I%2FMOeb4NkGOpYBgDa9cgVVOgKMLGd58yp7dP5ol1hPBcphWU5NrcXRNF%2BkD4s%2F3GOZHIQl8aUEXG16Y3CGCKzVVBFXG2fZvuYOs5IJJSyxqkmHduQ%2BMer%2BCDH7ZMMbjnbQxyUqEHwSFXe2%2BztRSUZd4Vw3PBkhRjJZqMrsWQ8ju2c0fJU3OwvbDLG0f5GonEoLf7Uofj2KcOEHOU5YRE2R&X-Amz-Signature=138c375fd1501f3539e122e49bc35532a1ab5db4f36125e3d29fe683d80aedaf&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=0f17feef89f4324c&x-notion-source=api)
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

