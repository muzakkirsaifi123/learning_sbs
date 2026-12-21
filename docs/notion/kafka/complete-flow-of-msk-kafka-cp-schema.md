# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667LAASKM2%2F20261221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261221T222638Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFUaCXVzLXdlc3QtMiJHMEUCIAyElDvrApjxi4WH3M%2FofGHabYhwgTYPphak7iCSsonbAiEAiQjn4yik0b0SdCzP5%2Bt7ADHHpgrBTLHDwpP6kkQ%2FUscqjgQIHRAAGgw2Mzc0MjMxODM4MDUiDGJqKE5RcTDncfUowirrAwv%2FKpZgghLUgakiNSiBBQVQ3QAte91aVo4vpytwDLT%2Fmj%2Fj62D%2BQIY%2FpCeBO8V0EaBHSPARYW3SihS6f5YCjZL3OPm2evtO3DYY80xHWim7%2F7A0euNCOSjkrJ5NUwRLWtCVD9f4TH612O978prXomvf5Bnip0FskWn2391HSDq8QrrAhHTY1fLbH8sSj509NzcWkj8CU7W8c6VNE8yjrb6%2FByls4FhBs1phh2zzUX%2FxxCBoMDrSqcXYaWyRu5p0PcxA1OjTVTPwGwH6eKZdPwErhSJ0v0irsvTJirForuptrd54J2bZnoFmhD%2BED0IsviWSwQR%2B4y5l859qi2UFxVZfbSghDHrVCjDH87g81HmZttt4wJ6cMaUFAegwIqHe8wdZAyIclEIpN9IVJPMyh%2Fp%2FBCYTzG6xniCtP0tdzmIsdZYfvBleW93ZSyJxNiGbe%2Fg4KG5dnwu7PRfknx6be8Dw74%2BBEW2mr4pB8n4gSSv%2F1pYy25KmEn8RZWPDzVqyEdHJ4zqPO%2F7wEYY1pjsW59kc6plC2Ri9SMwO84Pz5vu%2BlaDZEioQVjrlIftV4kK8yaRXHQygUrOFKvX1IA%2BphYSyZ43i6Y1Dz6t4WWyk6yK7vhQQq%2B9D5SfdZTqz1hkZS3SKr9gl2HJ5cjUOMJikptkGOpYBDpamsHuzGZvovTzy1zWySWrpC94dmnHoYDW%2FMrnal3p58e53NXfrNch6ir7fYfP9ojEKfXLAHo0H9p5c1QUaS%2FrN0pTAbpgSZtgDA04uAzPd%2Bfg3NmlKG8v08tErRSJKD0bipSIvv3EGbFvYGknIGomkSFN6jda1KE3Lbbae72f09RT1YuxkE%2Bx18EO6JnQwyyNhl4Pk&X-Amz-Signature=75e0ae1c96cb412d3de1368d2c066347bfc9fbdcac228af8670bbf7a92b83d17&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=5286fda87bab94f5&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667LAASKM2%2F20261221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261221T222638Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFUaCXVzLXdlc3QtMiJHMEUCIAyElDvrApjxi4WH3M%2FofGHabYhwgTYPphak7iCSsonbAiEAiQjn4yik0b0SdCzP5%2Bt7ADHHpgrBTLHDwpP6kkQ%2FUscqjgQIHRAAGgw2Mzc0MjMxODM4MDUiDGJqKE5RcTDncfUowirrAwv%2FKpZgghLUgakiNSiBBQVQ3QAte91aVo4vpytwDLT%2Fmj%2Fj62D%2BQIY%2FpCeBO8V0EaBHSPARYW3SihS6f5YCjZL3OPm2evtO3DYY80xHWim7%2F7A0euNCOSjkrJ5NUwRLWtCVD9f4TH612O978prXomvf5Bnip0FskWn2391HSDq8QrrAhHTY1fLbH8sSj509NzcWkj8CU7W8c6VNE8yjrb6%2FByls4FhBs1phh2zzUX%2FxxCBoMDrSqcXYaWyRu5p0PcxA1OjTVTPwGwH6eKZdPwErhSJ0v0irsvTJirForuptrd54J2bZnoFmhD%2BED0IsviWSwQR%2B4y5l859qi2UFxVZfbSghDHrVCjDH87g81HmZttt4wJ6cMaUFAegwIqHe8wdZAyIclEIpN9IVJPMyh%2Fp%2FBCYTzG6xniCtP0tdzmIsdZYfvBleW93ZSyJxNiGbe%2Fg4KG5dnwu7PRfknx6be8Dw74%2BBEW2mr4pB8n4gSSv%2F1pYy25KmEn8RZWPDzVqyEdHJ4zqPO%2F7wEYY1pjsW59kc6plC2Ri9SMwO84Pz5vu%2BlaDZEioQVjrlIftV4kK8yaRXHQygUrOFKvX1IA%2BphYSyZ43i6Y1Dz6t4WWyk6yK7vhQQq%2B9D5SfdZTqz1hkZS3SKr9gl2HJ5cjUOMJikptkGOpYBDpamsHuzGZvovTzy1zWySWrpC94dmnHoYDW%2FMrnal3p58e53NXfrNch6ir7fYfP9ojEKfXLAHo0H9p5c1QUaS%2FrN0pTAbpgSZtgDA04uAzPd%2Bfg3NmlKG8v08tErRSJKD0bipSIvv3EGbFvYGknIGomkSFN6jda1KE3Lbbae72f09RT1YuxkE%2Bx18EO6JnQwyyNhl4Pk&X-Amz-Signature=8942c48fab96f300fdb9f37b83e822d23e436531449ec7b5954257cc7885b503&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=2df49434a0c67485&x-notion-source=api)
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

