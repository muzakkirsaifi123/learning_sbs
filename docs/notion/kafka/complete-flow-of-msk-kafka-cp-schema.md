# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VYWOODK3%2F20261205%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T114012Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEMv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCtnVjLXDvmSU1I9VYnicngxq4UkJH%2BpSYxnwVwA7DFdgIgK4qwJUZmOCtGrvixlr2D8e9%2B8SnbevBImfQWoDnPfsEqiAQIk%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDAHe%2Fs7Od9%2F9hFnvxircA0oUpCZXnd6H5EC5laeiC29b8i3ypkmUTxXhrR2RwsBx2VPhg3iVsRjRgwO1HWyX8p7LiSbZ1Iiv7wmU8i32twOFNVbr3HBtmuQsSMWD4%2B47CelVWOGjJlBI4aSbDs7qplEvMZriDW2E%2FIYPQbioCP6hvVYrfS%2BD4ZkSXWApJaN%2B09hyIiYjwcoNjpDGbOVi8pd49FUyPvJiGRu5G1NWbkFeRtDObPZfX4wmrJDTpFxas2%2BOBzciUdg2uczQRfJhOV2dgOO6FZ34ZsFm4NtXA7GBz5muQg2roFIEqj7vLM85ISqGebxzIvhOyNUXmjQ72me%2FTC%2B0QkZKZULUxfJat95%2FUsluPYJ1nRIAThIGiwtCSfYzWSb7KVxs0r1QtVA9dDLCY9qwCIA2%2FxRcm4NQ2R42mIuwQoASBz00VIM3a16cvu30S9pTK%2BBpfml9WBiemcpnkGS0C66tzO9IwKAbETGZF2PgoUEc2HdaKltkhfirBDTnilV2t0hu9%2FPGONOzVkvCxxJiPn5wsn%2FT%2BTHs2Pk09yagMzjRBO%2FtAILAdBXYe6Dlcm40XGaQThK4nO96%2B0SdrejwJwxb0tvtk64ZmgruagmtzJ1d02ScZlf9J0fXP2LmqlVRdOul%2FpYYMLPSz9gGOqUB7pRIBGpE82UAaCv3ZEH5CM1pj5Vaw2baSKbFJxie8q1xAJRC92dQf9MIAqNeohc6hoW%2FzdHxP5qldxWzD%2Fco%2FzpWuylm0i3JJ3Qd2DVZlezb4O03HfnzAN0mVfMceSEuwuibl7jp4wv2ZvSWismIKhGqZU50ywKjtpqmriafh0KPmrsO8iUWoADZlTIQC3Sv3icQQH%2Fa8kN9YoLQc2EFGrnb4ISx&X-Amz-Signature=3b30d63c6ce94f2921148c2cdd708e24f30542d273cc20c39e13ce5d7dc3b339&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466VYWOODK3%2F20261205%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T114012Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEMv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCtnVjLXDvmSU1I9VYnicngxq4UkJH%2BpSYxnwVwA7DFdgIgK4qwJUZmOCtGrvixlr2D8e9%2B8SnbevBImfQWoDnPfsEqiAQIk%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDAHe%2Fs7Od9%2F9hFnvxircA0oUpCZXnd6H5EC5laeiC29b8i3ypkmUTxXhrR2RwsBx2VPhg3iVsRjRgwO1HWyX8p7LiSbZ1Iiv7wmU8i32twOFNVbr3HBtmuQsSMWD4%2B47CelVWOGjJlBI4aSbDs7qplEvMZriDW2E%2FIYPQbioCP6hvVYrfS%2BD4ZkSXWApJaN%2B09hyIiYjwcoNjpDGbOVi8pd49FUyPvJiGRu5G1NWbkFeRtDObPZfX4wmrJDTpFxas2%2BOBzciUdg2uczQRfJhOV2dgOO6FZ34ZsFm4NtXA7GBz5muQg2roFIEqj7vLM85ISqGebxzIvhOyNUXmjQ72me%2FTC%2B0QkZKZULUxfJat95%2FUsluPYJ1nRIAThIGiwtCSfYzWSb7KVxs0r1QtVA9dDLCY9qwCIA2%2FxRcm4NQ2R42mIuwQoASBz00VIM3a16cvu30S9pTK%2BBpfml9WBiemcpnkGS0C66tzO9IwKAbETGZF2PgoUEc2HdaKltkhfirBDTnilV2t0hu9%2FPGONOzVkvCxxJiPn5wsn%2FT%2BTHs2Pk09yagMzjRBO%2FtAILAdBXYe6Dlcm40XGaQThK4nO96%2B0SdrejwJwxb0tvtk64ZmgruagmtzJ1d02ScZlf9J0fXP2LmqlVRdOul%2FpYYMLPSz9gGOqUB7pRIBGpE82UAaCv3ZEH5CM1pj5Vaw2baSKbFJxie8q1xAJRC92dQf9MIAqNeohc6hoW%2FzdHxP5qldxWzD%2Fco%2FzpWuylm0i3JJ3Qd2DVZlezb4O03HfnzAN0mVfMceSEuwuibl7jp4wv2ZvSWismIKhGqZU50ywKjtpqmriafh0KPmrsO8iUWoADZlTIQC3Sv3icQQH%2Fa8kN9YoLQc2EFGrnb4ISx&X-Amz-Signature=829ce5aca8434b606a08c647a2cfe2530a25a1eb04442ed90a05e21588129f8c&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

