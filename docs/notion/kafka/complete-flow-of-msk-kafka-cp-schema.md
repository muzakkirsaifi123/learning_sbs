# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TYSICNWE%2F20261217%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261217T124124Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIEboM5g4QDeHwVDFPXCebu0xm3bj8ZDWwkKUs%2BVwtvR6AiAgsAzrIfsnrPO7m81DMDLsYf3AuMo%2BD%2BKv91eOeUj3AyqIBAiz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMLZGnZ1%2FsGViA02zcKtwDwd1IBYEjHfhGOaFu54P%2BPenz2aYXLmrw%2Bu3EbxNuxZR2vKP6yvpHRtYtCMifNuCsGiMqGK7BPCJMZ2PbI%2F6dJa61yuXK3EEE0jAo67RK2p541AJhJpcEkmt17c%2BizqKznPitSkYnmK6QJPpIuPt8Gzkr2VJWWU7HV6y7KoID%2BNMErqbGr3Ll7JGpmIB%2BQbk2zRgAX%2FJJR%2BpKDMnnh36GFGdngZh31amzEaoKv1iW8ZRmd0D9b5laab16lYOqllTcoFQzXQk2RM%2FxMXLQd%2B1OXWSwRy8IqdowsdycmWyl%2BG%2FSBL9sg7RBL%2Bm90THeEbbszQ%2B10TfNOmrTO7Y2NJqKnqfywjlyNueZUsojE99eQYGQ4XFI8EArfsSn0nw6KPRdA%2BC4l78Ovim4XTn9R6ZIJjXl3HwP1b1SMoW%2Fl6S7fgk%2BxxqEvXgXqAXrtRv2J%2BfEoiLB15wlsX2j%2BT%2FpFfRxC2vJYyn2awpNooRCsyJUSCz1YL8PohuzkOj68sTxTFnpYCeuiwjqhB06K20bTSb4rtwJljjwBht1mC2HjmL%2BfnzLv6V%2FDCUuBJiovuESME8esMqiIYfdqbr4I86vUsZYJrAx18vaISeX7Jlxs2V5JOEoJ6n6Z0ZK74e%2FEnow3PiO2QY6pgElP22z3rcFR%2BkxuOFzB21J9k82Jz3JwuLDpzjw91T02XCY6uJeIJx7PL7Yup8Lk%2F84MINyyOfn2vZTqog4d7RYQvoOi%2FEdVZKR2CKcV%2Fwyv2XduD9JqiHT4Wc2AV%2B0CCQk1UJL9znTy8DBsbwNzvLe%2F5WGI03TszgxtcQHqvye%2BXCAji%2BJlTHLp5ZE705q9ylcOCMkNzTcKFm9SG1HSs0VtPC1cDRX&X-Amz-Signature=d7dcf08e71ccf57c6864c8d215771d79b2e0243c79b19111136509f618a8f814&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=2a39cddb38481837&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466TYSICNWE%2F20261217%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261217T124124Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIEboM5g4QDeHwVDFPXCebu0xm3bj8ZDWwkKUs%2BVwtvR6AiAgsAzrIfsnrPO7m81DMDLsYf3AuMo%2BD%2BKv91eOeUj3AyqIBAiz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMLZGnZ1%2FsGViA02zcKtwDwd1IBYEjHfhGOaFu54P%2BPenz2aYXLmrw%2Bu3EbxNuxZR2vKP6yvpHRtYtCMifNuCsGiMqGK7BPCJMZ2PbI%2F6dJa61yuXK3EEE0jAo67RK2p541AJhJpcEkmt17c%2BizqKznPitSkYnmK6QJPpIuPt8Gzkr2VJWWU7HV6y7KoID%2BNMErqbGr3Ll7JGpmIB%2BQbk2zRgAX%2FJJR%2BpKDMnnh36GFGdngZh31amzEaoKv1iW8ZRmd0D9b5laab16lYOqllTcoFQzXQk2RM%2FxMXLQd%2B1OXWSwRy8IqdowsdycmWyl%2BG%2FSBL9sg7RBL%2Bm90THeEbbszQ%2B10TfNOmrTO7Y2NJqKnqfywjlyNueZUsojE99eQYGQ4XFI8EArfsSn0nw6KPRdA%2BC4l78Ovim4XTn9R6ZIJjXl3HwP1b1SMoW%2Fl6S7fgk%2BxxqEvXgXqAXrtRv2J%2BfEoiLB15wlsX2j%2BT%2FpFfRxC2vJYyn2awpNooRCsyJUSCz1YL8PohuzkOj68sTxTFnpYCeuiwjqhB06K20bTSb4rtwJljjwBht1mC2HjmL%2BfnzLv6V%2FDCUuBJiovuESME8esMqiIYfdqbr4I86vUsZYJrAx18vaISeX7Jlxs2V5JOEoJ6n6Z0ZK74e%2FEnow3PiO2QY6pgElP22z3rcFR%2BkxuOFzB21J9k82Jz3JwuLDpzjw91T02XCY6uJeIJx7PL7Yup8Lk%2F84MINyyOfn2vZTqog4d7RYQvoOi%2FEdVZKR2CKcV%2Fwyv2XduD9JqiHT4Wc2AV%2B0CCQk1UJL9znTy8DBsbwNzvLe%2F5WGI03TszgxtcQHqvye%2BXCAji%2BJlTHLp5ZE705q9ylcOCMkNzTcKFm9SG1HSs0VtPC1cDRX&X-Amz-Signature=f2f14cd7400ce410eb6ee66b7ab012d8f8952a273a053ae39ab7ce40fa82daed&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=c4d1970157060fe8&x-notion-source=api)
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

