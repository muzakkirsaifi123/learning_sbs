# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664TABR2KI%2F20261217%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261217T051703Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOT%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIAIzCMEAcSgSrG0zPAESNx5I9a53lXFCMYzoCN0P2DnvAiEA2vPUbcYwZ7C9Hx9ee6UAysh84Dpl8d%2BgfuQkvsLqS%2FAqiAQIrf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDF8%2FVnNbm4okcbBWNircA1vaMTUc3pebKW5dkhmR4VsZmg9htO%2B%2FPf%2FqwkbyNAxP51iYq8h8v0NWciNAg1%2BA3k%2FP4LNXgzRDSfE6F%2FRFdPyv%2F4PAPMzkZdE71RP7yVUvBtt%2BO7%2BqJoTN2lMFYbrSXWSGTybSeMkxMkeOuhksiQMB60gzyocOwIihpgkiztrr5PIhvX66M9T2BKHfbU5qocuAGpfie6Q%2BYdqx1n4xuuclT%2Bnx8zZeCavst1mj6%2Fnu0CLT8ciC0QMkGZt28QZGg9oyi0jZ9ENpJUNnvlxmRIY3%2BK4t09w9VjfyJdy7Hdr3%2BjPfPsdJK6rRDxXxGHOp03nVwpv3muQRZbhCz611Jb2NZPJkR%2FFkIrp%2FYkl%2FKlWS3OHSSg7yBXsseAZ15peoEoMH8AJ13Ayhk2kxj3kYy2jHl%2FmLl2DLzLuIMJxcE8y5JbTtP3g0vdHv29LxlvLyE7Z7iRnO71o5dtjyPZzgQBT%2BImKpB52t1gO%2FAcz82PQsh33DFo86rw7c3J%2FjVGj%2ByBJgUCEJxBPOScke7ALbn8QSxRVCTz1ujhfR51vy0eXeHUbJsQXvOun%2F9IFfSGc6ILSpGcFJMSo3aGhwgYEYt2VJdrqE8QzFLbYNiavss49gbDDycsi%2FuITL8nGUMPu2jdkGOqUBdE91BLScyXAAZ5PrhBXTIjru7oiKb8UQnPb0JMru5drTxR0CBnnR79Y6fQje%2FejAri8sGRuEEMIZeiW3A1eLMC7CebGVmW63XTWBuHxIHVox5z4hP3coKw3gfr1BmwDDwm4B34L1COcJ%2FcwqJEhi0AIhJKpficwlpNzInNtd5m1kcnp%2FWtFMaQQKdjel7hd%2BbhfCTFOTsKey%2B%2BQHiaFMMxaurBiW&X-Amz-Signature=9a8f35148c9cd92707b2ddd05a43e774b546bbced2e738d86ef8f64adb2c4541&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=15cca7239aa61226&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4664TABR2KI%2F20261217%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261217T051703Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOT%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIAIzCMEAcSgSrG0zPAESNx5I9a53lXFCMYzoCN0P2DnvAiEA2vPUbcYwZ7C9Hx9ee6UAysh84Dpl8d%2BgfuQkvsLqS%2FAqiAQIrf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDF8%2FVnNbm4okcbBWNircA1vaMTUc3pebKW5dkhmR4VsZmg9htO%2B%2FPf%2FqwkbyNAxP51iYq8h8v0NWciNAg1%2BA3k%2FP4LNXgzRDSfE6F%2FRFdPyv%2F4PAPMzkZdE71RP7yVUvBtt%2BO7%2BqJoTN2lMFYbrSXWSGTybSeMkxMkeOuhksiQMB60gzyocOwIihpgkiztrr5PIhvX66M9T2BKHfbU5qocuAGpfie6Q%2BYdqx1n4xuuclT%2Bnx8zZeCavst1mj6%2Fnu0CLT8ciC0QMkGZt28QZGg9oyi0jZ9ENpJUNnvlxmRIY3%2BK4t09w9VjfyJdy7Hdr3%2BjPfPsdJK6rRDxXxGHOp03nVwpv3muQRZbhCz611Jb2NZPJkR%2FFkIrp%2FYkl%2FKlWS3OHSSg7yBXsseAZ15peoEoMH8AJ13Ayhk2kxj3kYy2jHl%2FmLl2DLzLuIMJxcE8y5JbTtP3g0vdHv29LxlvLyE7Z7iRnO71o5dtjyPZzgQBT%2BImKpB52t1gO%2FAcz82PQsh33DFo86rw7c3J%2FjVGj%2ByBJgUCEJxBPOScke7ALbn8QSxRVCTz1ujhfR51vy0eXeHUbJsQXvOun%2F9IFfSGc6ILSpGcFJMSo3aGhwgYEYt2VJdrqE8QzFLbYNiavss49gbDDycsi%2FuITL8nGUMPu2jdkGOqUBdE91BLScyXAAZ5PrhBXTIjru7oiKb8UQnPb0JMru5drTxR0CBnnR79Y6fQje%2FejAri8sGRuEEMIZeiW3A1eLMC7CebGVmW63XTWBuHxIHVox5z4hP3coKw3gfr1BmwDDwm4B34L1COcJ%2FcwqJEhi0AIhJKpficwlpNzInNtd5m1kcnp%2FWtFMaQQKdjel7hd%2BbhfCTFOTsKey%2B%2BQHiaFMMxaurBiW&X-Amz-Signature=bdee734158d72769d6ec6825928d209f88638f21448366eca4762a81bbb7471f&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=9f98c0f189522b4e&x-notion-source=api)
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

