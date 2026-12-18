# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46663XAETVV%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T091817Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEAEaCXVzLXdlc3QtMiJHMEUCIC%2F6LsuDP%2FMkLUwoBHvQyezgzdMPP5guCF%2BnGRCOBuHJAiEA2dR9QJaUH3Rr8PTPSeaQVbajv%2Fcz07t%2BVnlRgZZIT7AqiAQIyf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDAGkQ1IR%2Fctr9ApaTCrcA3QrhEaB7np11jwD8C%2B7kwivD9L0xlruH2IfizvFgyvsfdy802pbrkrRoX8g6ucysfjV4JhDjK98SNXEa6p67aSq97rAbmzG08CuKdn7C1IOPL3BM4YLHC27Pf9IZCQUGZV%2FM2zuaMkn821J%2FSom02m5vB4qT1A8ftsQcWV7vHaWR1MEhN2d9ZMXB9AaNBLyRRkhcYtSqSs%2F3ICTLApaIhm4MhL3sXlRP2FENCcGsOPWP5NRWdDZ5%2Fi98O5jja%2BoJL9VmFp7rZ9WXIHQmOdy35nww3diGR5aJgVBBKT51xXZY273G%2F%2Fig%2F0EowlQKh3VNolMIFPG38tDXLW22Qq4nic0pb9jt6SwtBOC%2BBgmSlET4ly6OeC05Tu5%2BcQGrU6fH3uWEqe2htbdbkopzL4vARpbTTSTEod0rtMCqOkRKIgDnnsSBFQVr%2FeraiPMovwrBctsRm1Motrt0yAwlC42P1TeFtZ3gYNaGfS0V2RE6368Pk4b%2BvHW7cqQhpgNQapxfrWx%2Bv0tVZ%2BHAdsZPUCKUxIU9Pl3HkG8Djau8zrbl9P%2BsREavkGXI5IDm651jmfpW9y%2FEsPhNeJ8EgFyNNa9o4JQA3cwQCZyx3PJCUzR6BXhm6iRR6TZ9xTgwrcyMP3dk9kGOqUBr99QUoL1YvdLLvP8D3Yl%2FL0X4s47q5JpdsBAdRIM2dL3aWurHebngNpSZaDDUNoLFlyiEtG0%2F24xBpT9GZ6TW6Ebu97fhYrtuaj6AM1ECVX8aGudMK9i7lPxwLWyGTMmWcgwn5XlZY806UAAgDtONYI5%2BgnUIuH%2FOnnt4ryaqyTSVZZAVAjbqN1U8cNhiqrCI3Yfh6aU3nmhITiF8de%2FWxRw6c5v&X-Amz-Signature=7f7aec6acad893500b7cd318994efb25002aea6dda8e9db8ab3be75d12c7d231&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=ee6c46adaeb22650&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB46663XAETVV%2F20261218%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261218T091817Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEAEaCXVzLXdlc3QtMiJHMEUCIC%2F6LsuDP%2FMkLUwoBHvQyezgzdMPP5guCF%2BnGRCOBuHJAiEA2dR9QJaUH3Rr8PTPSeaQVbajv%2Fcz07t%2BVnlRgZZIT7AqiAQIyf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDAGkQ1IR%2Fctr9ApaTCrcA3QrhEaB7np11jwD8C%2B7kwivD9L0xlruH2IfizvFgyvsfdy802pbrkrRoX8g6ucysfjV4JhDjK98SNXEa6p67aSq97rAbmzG08CuKdn7C1IOPL3BM4YLHC27Pf9IZCQUGZV%2FM2zuaMkn821J%2FSom02m5vB4qT1A8ftsQcWV7vHaWR1MEhN2d9ZMXB9AaNBLyRRkhcYtSqSs%2F3ICTLApaIhm4MhL3sXlRP2FENCcGsOPWP5NRWdDZ5%2Fi98O5jja%2BoJL9VmFp7rZ9WXIHQmOdy35nww3diGR5aJgVBBKT51xXZY273G%2F%2Fig%2F0EowlQKh3VNolMIFPG38tDXLW22Qq4nic0pb9jt6SwtBOC%2BBgmSlET4ly6OeC05Tu5%2BcQGrU6fH3uWEqe2htbdbkopzL4vARpbTTSTEod0rtMCqOkRKIgDnnsSBFQVr%2FeraiPMovwrBctsRm1Motrt0yAwlC42P1TeFtZ3gYNaGfS0V2RE6368Pk4b%2BvHW7cqQhpgNQapxfrWx%2Bv0tVZ%2BHAdsZPUCKUxIU9Pl3HkG8Djau8zrbl9P%2BsREavkGXI5IDm651jmfpW9y%2FEsPhNeJ8EgFyNNa9o4JQA3cwQCZyx3PJCUzR6BXhm6iRR6TZ9xTgwrcyMP3dk9kGOqUBr99QUoL1YvdLLvP8D3Yl%2FL0X4s47q5JpdsBAdRIM2dL3aWurHebngNpSZaDDUNoLFlyiEtG0%2F24xBpT9GZ6TW6Ebu97fhYrtuaj6AM1ECVX8aGudMK9i7lPxwLWyGTMmWcgwn5XlZY806UAAgDtONYI5%2BgnUIuH%2FOnnt4ryaqyTSVZZAVAjbqN1U8cNhiqrCI3Yfh6aU3nmhITiF8de%2FWxRw6c5v&X-Amz-Signature=b50f2d2329fbd40e03457c800856f3983ecc70ab1327bcb756f1869cae850e22&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=7d8bb89ad3a0b4f1&x-notion-source=api)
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

