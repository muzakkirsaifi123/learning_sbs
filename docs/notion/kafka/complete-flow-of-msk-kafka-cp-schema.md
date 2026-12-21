# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZHZDHSDR%2F20261221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261221T144126Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEE4aCXVzLXdlc3QtMiJHMEUCIQC16xft798A60nJz2%2BOYh3qfkKZ84bW7Y0x1%2BRaHS%2FmqgIgD4e0%2Bipw5b0Yxegb%2Bc4sQ4IM%2BcAa6RYRe2v7Tu0l3UcqjgQIFxAAGgw2Mzc0MjMxODM4MDUiDKTQHr%2BP3gByz0eXgyrrA%2Fu2V5pUXMKoGI%2Be%2BmdZ1Q1mi7bkkfCs6CFomu%2BA1kRZSyBaEu5sudH65T%2BBCvarg%2F%2BufdceorIaDB3MOfeq5aT9wqrUH%2BamO%2F%2Bgn8E%2FIz07wlftxDDC2BUa3yHaAKVni0cWS2qMhs1hNWlZMwwvKkd9Npcdf6bPzPx03M%2FxcSzT8q%2B5%2Bpw%2FXrxqtAG9%2BHItiPD1vxl6ur6yM9tKGke7Ro3XqNwS5sMkXXiB5CYcMdgJl7iIdJLvYiTXC2Lv1TaF8BwxFnnDnYfHUEPOvaTvebm8WEODcn3y0C4I5C0FI5zHe9LHeDB7bLx1T9u4eOcVPm%2FsOBQuzQsQuliz8kVmumIa42l1CqNj74JsZKi%2FYVBkw%2FpaRjOrD35fafUS7Yy254jtXtaSOXrHPCSdheAohQGVgmxNB04Qxvi2wUJN10BylQrGXCjN35EEbMaj%2FfoiiXCPoYFXnIF9%2Bu2Soppg5%2BHHKfrTtYTfoQH98yIuydFeMHoiplKs2yJaJgz%2F4HEdLdpgq0AhMOiwAxPEP3BOvmdlyWFbrRk48kT%2F1sg4FByqqOtcp0hLoL6LytoJAm2PilbeM%2BNLPCK%2BeoMhP20MGWg%2BL%2BwlwhiEuUh8XmEYso36q7fXIDiJm%2BopdBQKNkL3PZtgvpOgVV81wZr2MKzipNkGOpYBIH0H9BtIR6N5ts2TF5I3hp%2BaL3n0yLZ1NQiA5DOpZYZyi%2FEuFwzJ6KeOJ8NFe57b8S9yFlpQHLgygOXUlvkWvKBnw%2BMgW7xrd6rRsFROXKCN41flu%2F7vDNocirorz%2Fgz4RDNS3SSSOqKYfbzb2Z0%2FZhZv6FSRgxbqprre3B9eBoGeiNSz7fIU0mnc6x5xE4c111ozG%2BZ&X-Amz-Signature=564cf1adee3c39f11e7058439bdd20be83dcd7907da2ee32299ff4e10ac808ae&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=02925a01fedf6d07&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466ZHZDHSDR%2F20261221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261221T144126Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEE4aCXVzLXdlc3QtMiJHMEUCIQC16xft798A60nJz2%2BOYh3qfkKZ84bW7Y0x1%2BRaHS%2FmqgIgD4e0%2Bipw5b0Yxegb%2Bc4sQ4IM%2BcAa6RYRe2v7Tu0l3UcqjgQIFxAAGgw2Mzc0MjMxODM4MDUiDKTQHr%2BP3gByz0eXgyrrA%2Fu2V5pUXMKoGI%2Be%2BmdZ1Q1mi7bkkfCs6CFomu%2BA1kRZSyBaEu5sudH65T%2BBCvarg%2F%2BufdceorIaDB3MOfeq5aT9wqrUH%2BamO%2F%2Bgn8E%2FIz07wlftxDDC2BUa3yHaAKVni0cWS2qMhs1hNWlZMwwvKkd9Npcdf6bPzPx03M%2FxcSzT8q%2B5%2Bpw%2FXrxqtAG9%2BHItiPD1vxl6ur6yM9tKGke7Ro3XqNwS5sMkXXiB5CYcMdgJl7iIdJLvYiTXC2Lv1TaF8BwxFnnDnYfHUEPOvaTvebm8WEODcn3y0C4I5C0FI5zHe9LHeDB7bLx1T9u4eOcVPm%2FsOBQuzQsQuliz8kVmumIa42l1CqNj74JsZKi%2FYVBkw%2FpaRjOrD35fafUS7Yy254jtXtaSOXrHPCSdheAohQGVgmxNB04Qxvi2wUJN10BylQrGXCjN35EEbMaj%2FfoiiXCPoYFXnIF9%2Bu2Soppg5%2BHHKfrTtYTfoQH98yIuydFeMHoiplKs2yJaJgz%2F4HEdLdpgq0AhMOiwAxPEP3BOvmdlyWFbrRk48kT%2F1sg4FByqqOtcp0hLoL6LytoJAm2PilbeM%2BNLPCK%2BeoMhP20MGWg%2BL%2BwlwhiEuUh8XmEYso36q7fXIDiJm%2BopdBQKNkL3PZtgvpOgVV81wZr2MKzipNkGOpYBIH0H9BtIR6N5ts2TF5I3hp%2BaL3n0yLZ1NQiA5DOpZYZyi%2FEuFwzJ6KeOJ8NFe57b8S9yFlpQHLgygOXUlvkWvKBnw%2BMgW7xrd6rRsFROXKCN41flu%2F7vDNocirorz%2Fgz4RDNS3SSSOqKYfbzb2Z0%2FZhZv6FSRgxbqprre3B9eBoGeiNSz7fIU0mnc6x5xE4c111ozG%2BZ&X-Amz-Signature=1959e2d845496af3c444af3a19278a615ea71031874a184822b2a8d0f3e4eec7&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=aa03cbb4a557fd1c&x-notion-source=api)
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

