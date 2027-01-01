# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QLMC3EQZ%2F20270101%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270101T171241Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFgaCXVzLXdlc3QtMiJGMEQCICPEKt%2F9wmXW725Oqn5Wgs6urtEOp%2BPw%2BJpjURztckW%2FAiBxqi3R1w8Oy5YybPZ2axcrdrHGsA3Wi%2BjS4ZBeVcFeQiqOBAggEAAaDDYzNzQyMzE4MzgwNSIMiI6Yl%2FmTCD5MTD2vKusDpQ%2B9XSOZ24LYn3C2%2FZpkG9S%2BP%2BRaMl1Ljd%2BmWkyuJT4NxUJfw0nGqp%2BJT8X%2Bgb%2FW12nEy9aZVGvz57n0PE6t29h%2FLjhjGv69wqiSSpwscCLiiV0hLExT8M2hzK55ZzNk62A8Bn7WN7%2BXU9v%2FhJsIMw4EsB7UOsFZ%2FPwRaRatShg%2FDIjSm9nQW6aZ3NYExMyDFi14p2qytAzl0bobF4llnp39aOF3s6q00u0VQvTQt9AHy3zNTW0QtFKKIIyDN49zeNC41ybCuEFJGzsudObRoMNXmfiGSJ9rwaHRLQ52NKTH0ab%2BShHRXTQzp7cvsfYue0YtRiXUTJ%2FKY3Qtdis1IenoMz7KUPGkGuo5JDAz%2FLAldX%2BGqG9mvv4gZQ1Gz0eyYkW0vaJxPrxNSAM36KNqdL6pFuiMvL93I%2F%2FHuFxi48wQHye%2BddWqeCdwVW55RT%2BkJgssmwUJd0%2BHXZRscbvC%2F8d4dytCDJmceska66mkVv4pdT4ks3aA1ZcF%2FM4CsSFk5ck%2F3tlM73xH9TpN3ayglE58Zd8Xnttb6CAISNrdSdwSH8OVtfBnF3MRDO2ZxtaWe%2BKTWtcmYA7GFNhLH5wY5K%2FBeY0i516Gn4tTaGl15TZkk%2B62Bw8Y60SBmfPrlAia6IoHHFSkY73NtuUw%2Bonf2QY6lwHd%2BbVsRQ3QjK3tONf%2BJp4AxzUxP%2FlGoC7JxzjnOU3KeEa6MiwDsCS%2BNnbJHjqX1g7oxka7SClb%2BCOm%2FHPikRovdkVunwcYkGRDixuZmMe1uDRxYYo3osoOvOuhJil3nQl6LEww%2FlEePb7vOpJ0oHE%2F1QYgAVW7UPZGr%2FqG0zs%2Fj50FnrWsypg4s51iAOwqduB93A4I7fK7&X-Amz-Signature=a224656dd2838d89ba65e2500fb277b205e73a5e567bad5cea6d60cf0a017730&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=b165cba1e0c4e24f&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QLMC3EQZ%2F20270101%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20270101T171241Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFgaCXVzLXdlc3QtMiJGMEQCICPEKt%2F9wmXW725Oqn5Wgs6urtEOp%2BPw%2BJpjURztckW%2FAiBxqi3R1w8Oy5YybPZ2axcrdrHGsA3Wi%2BjS4ZBeVcFeQiqOBAggEAAaDDYzNzQyMzE4MzgwNSIMiI6Yl%2FmTCD5MTD2vKusDpQ%2B9XSOZ24LYn3C2%2FZpkG9S%2BP%2BRaMl1Ljd%2BmWkyuJT4NxUJfw0nGqp%2BJT8X%2Bgb%2FW12nEy9aZVGvz57n0PE6t29h%2FLjhjGv69wqiSSpwscCLiiV0hLExT8M2hzK55ZzNk62A8Bn7WN7%2BXU9v%2FhJsIMw4EsB7UOsFZ%2FPwRaRatShg%2FDIjSm9nQW6aZ3NYExMyDFi14p2qytAzl0bobF4llnp39aOF3s6q00u0VQvTQt9AHy3zNTW0QtFKKIIyDN49zeNC41ybCuEFJGzsudObRoMNXmfiGSJ9rwaHRLQ52NKTH0ab%2BShHRXTQzp7cvsfYue0YtRiXUTJ%2FKY3Qtdis1IenoMz7KUPGkGuo5JDAz%2FLAldX%2BGqG9mvv4gZQ1Gz0eyYkW0vaJxPrxNSAM36KNqdL6pFuiMvL93I%2F%2FHuFxi48wQHye%2BddWqeCdwVW55RT%2BkJgssmwUJd0%2BHXZRscbvC%2F8d4dytCDJmceska66mkVv4pdT4ks3aA1ZcF%2FM4CsSFk5ck%2F3tlM73xH9TpN3ayglE58Zd8Xnttb6CAISNrdSdwSH8OVtfBnF3MRDO2ZxtaWe%2BKTWtcmYA7GFNhLH5wY5K%2FBeY0i516Gn4tTaGl15TZkk%2B62Bw8Y60SBmfPrlAia6IoHHFSkY73NtuUw%2Bonf2QY6lwHd%2BbVsRQ3QjK3tONf%2BJp4AxzUxP%2FlGoC7JxzjnOU3KeEa6MiwDsCS%2BNnbJHjqX1g7oxka7SClb%2BCOm%2FHPikRovdkVunwcYkGRDixuZmMe1uDRxYYo3osoOvOuhJil3nQl6LEww%2FlEePb7vOpJ0oHE%2F1QYgAVW7UPZGr%2FqG0zs%2Fj50FnrWsypg4s51iAOwqduB93A4I7fK7&X-Amz-Signature=7d0f9be21de7fbf5dcbf2b8dcbb05dfe7d476883a326219ea899a250d2c8dcaa&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=db677842b87ee34f&x-notion-source=api)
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

