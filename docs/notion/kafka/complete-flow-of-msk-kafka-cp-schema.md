# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666IFVVOGE%2F20261205%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T200902Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEM%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDLjGNi0%2BytFoXURpfuPrgvrz%2F1Iftn8qLDUu097wderAIgGrq7qfuePCX8WpMR1KDVp7PVYfSZ1jU%2BdFglxfgiaF4qiAQImP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDIcuCxzMS5C4FomIIyrcA0hxach%2FDpi8zzXzLMhaJj%2BGxUpmok2MwkfigmIXsnVLhMdkAl4Zv8xJZxnfW8lMUCb5CpV7Qe%2FqSwiS3v4A%2FCfAeGlHSnUpPVuEQDNOtfmd8EQRmYahkBj4GA3RDMNmLlnf%2BKyVeJyDxaXkHHCbXRBQHSzikjBS1kHFpza899ikqaWsUNo%2FntLc1MwV62tN6nDcQaXAR83oWjqVoTTOthtRrNurXa4m9GpC2003WzObJu6DCCCxZi4aNwezQDgN%2Fx2LIOMHbM0ukHiXEadzCCguB0R8AHdzVyn71r8s3lKCWcX8Y936RjhgUqqGO6PNMYpErILGUBAGee6JHZJVRCAcIP6hqHMtOTM%2Ft%2BtmvjhLtKD%2F%2F3bMWBmEr%2BudemmnRMVRCzJZZW7xaG1Fdafu5iJDD9Y3XSfjpLgkFnFSGvf%2FTsJ2BRWdIA%2BJPXFKG0K4F%2FH8KwdTn6lSBjbnlHehiyQVmo%2F1Z%2FKh9KA0e2WpHG4Sl%2Fde%2FHsgWS9QXpiIUqnRyRlesk3bY7h4riUoHL5XNX3gg2eWHY7AcLB%2FLXWf18zTcJnM4Le4c%2Fw8o2bJUIiE0B8FT7vX2TAFGedxoX2pAuYT2zOC5KXcxUQkCvGHEJtvO6KEhk10VuXe7e%2BJMJvN0NgGOqUBDiVG8YEbp6CfMNctQEuZqXjniat7xmmMU5qbYUdm%2FHGM0JhvS2gTDJRfph18ti6S%2F4%2BlI%2B5W5HEF5ANE2rBS4XGYYXVZEDKTHRJUIVVug6mW7TyFQTQB57cPhCfMVBNK%2BA1qUfjVTpX1lgchTzpA2dxZs%2FWbHILyUNTSH4npuwQ1dEzIr4dSsu6HyNiJ9wid%2BzBvWb3%2FhicnKQ%2BDEVaXRItkHFwH&X-Amz-Signature=fa27cab5b94efe3b87df63efe754784048381f8c323c0a7fb06edddf2a5cdac3&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4666IFVVOGE%2F20261205%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T200902Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEM%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQDLjGNi0%2BytFoXURpfuPrgvrz%2F1Iftn8qLDUu097wderAIgGrq7qfuePCX8WpMR1KDVp7PVYfSZ1jU%2BdFglxfgiaF4qiAQImP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDIcuCxzMS5C4FomIIyrcA0hxach%2FDpi8zzXzLMhaJj%2BGxUpmok2MwkfigmIXsnVLhMdkAl4Zv8xJZxnfW8lMUCb5CpV7Qe%2FqSwiS3v4A%2FCfAeGlHSnUpPVuEQDNOtfmd8EQRmYahkBj4GA3RDMNmLlnf%2BKyVeJyDxaXkHHCbXRBQHSzikjBS1kHFpza899ikqaWsUNo%2FntLc1MwV62tN6nDcQaXAR83oWjqVoTTOthtRrNurXa4m9GpC2003WzObJu6DCCCxZi4aNwezQDgN%2Fx2LIOMHbM0ukHiXEadzCCguB0R8AHdzVyn71r8s3lKCWcX8Y936RjhgUqqGO6PNMYpErILGUBAGee6JHZJVRCAcIP6hqHMtOTM%2Ft%2BtmvjhLtKD%2F%2F3bMWBmEr%2BudemmnRMVRCzJZZW7xaG1Fdafu5iJDD9Y3XSfjpLgkFnFSGvf%2FTsJ2BRWdIA%2BJPXFKG0K4F%2FH8KwdTn6lSBjbnlHehiyQVmo%2F1Z%2FKh9KA0e2WpHG4Sl%2Fde%2FHsgWS9QXpiIUqnRyRlesk3bY7h4riUoHL5XNX3gg2eWHY7AcLB%2FLXWf18zTcJnM4Le4c%2Fw8o2bJUIiE0B8FT7vX2TAFGedxoX2pAuYT2zOC5KXcxUQkCvGHEJtvO6KEhk10VuXe7e%2BJMJvN0NgGOqUBDiVG8YEbp6CfMNctQEuZqXjniat7xmmMU5qbYUdm%2FHGM0JhvS2gTDJRfph18ti6S%2F4%2BlI%2B5W5HEF5ANE2rBS4XGYYXVZEDKTHRJUIVVug6mW7TyFQTQB57cPhCfMVBNK%2BA1qUfjVTpX1lgchTzpA2dxZs%2FWbHILyUNTSH4npuwQ1dEzIr4dSsu6HyNiJ9wid%2BzBvWb3%2FhicnKQ%2BDEVaXRItkHFwH&X-Amz-Signature=9b95aaadab28323a148d3a0f9e8bd424027b81535cdbbd648e5fd149a9ad92b0&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

