# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466S6GDAEQA%2F20261228%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261228T110041Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIEoXkYo4NNwxrX4d13OfVUl1wYm%2FOZbfzCr9H3kQnyhjAiA%2FSIjXIm3Bf3Cz%2FnaZDR%2FycjRAbRlBXq%2Fgi2AlkiEUbiqXBAi5%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMScKBNJpksGgzVp%2FVKusDYT3jgcF%2FHS7qPuKyk6RA50yZ9SprrI6yLM%2B2U2b3OvlimXQkW6HniJtP253xFvoGhFx8e1zXCO5TjDCx2uCTFp627KEno1IGhn8bvLCVzR0VXaomHty8Eroyyl6TcRF80O8Z4N088O1nBSxdLIJbccy2IHaGpDzCYz6A2MzlB4x9JAjwB92Jur%2FSZBOljUlufADPN87DhfZsIdwhTrUiyKMqDZida4Mxwvf44LvcJOfbrIpOrHEIQv8kipTz8%2FMKGCwj3s4vZa2X4ZQa84E2GlcEmKw0HI5YlvGA1sUwoAVYTiGbug3CX%2B12k0cM9ohfyI%2FYi3NfFD9C8GQ9Zx%2BIzIXLAqSdgu%2B755pvBGxQW4tX2a3TigIY%2B7lOr24%2FgbVVinyQvJLVeImMAV9maUOGsukOtEZowFyCMrtobX9kCpkhfcg8WkEDHNfjnATeBh4B%2Fv40dCjz83CJNOn0u4P2NoLQeFR%2BudcD2DBE5D7LX2WXzR1oalvUSGm0oBuPYI2ftWQ2dDhPhFQuFt6mkI6Q0X7SCfYXFB9S7f5hpGGjuKHLIbSFAifP4pj1ZZGlxuclpMYyKF2zP8ZvqvX04OerT17R9pqcSNvBZJt9iTl4AQWV9hCUGeVmd%2F%2BBN3%2BLDfBUn8ESVii1MBJSRMowhbHI2QY6lwGYFfE0lsWpL%2F98w7uqKepVLkbrcLse7jAMLgb%2FJPUTLG83WnVeE%2BR48%2FJ2qxGL2NcxANsXDdhgF8n4DuXG60QbiHyplu1cdq6YsEMpGR%2FnFWfmgJDaRYdO1h81hy%2BMpsT02M%2Bx11y02CPzMNN%2FwVaYq19AWx9G58fuv640rliBfy7GPwFA9%2BO%2BwhKARvzU3CVsS4SruZCv&X-Amz-Signature=615377012f857dfa84f9b9aa7292e6b63844fe6ad749e975b34b00f3628c6ca4&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=73cc9af0aa6f9b1d&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466S6GDAEQA%2F20261228%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261228T110041Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEPD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIEoXkYo4NNwxrX4d13OfVUl1wYm%2FOZbfzCr9H3kQnyhjAiA%2FSIjXIm3Bf3Cz%2FnaZDR%2FycjRAbRlBXq%2Fgi2AlkiEUbiqXBAi5%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDYzNzQyMzE4MzgwNSIMScKBNJpksGgzVp%2FVKusDYT3jgcF%2FHS7qPuKyk6RA50yZ9SprrI6yLM%2B2U2b3OvlimXQkW6HniJtP253xFvoGhFx8e1zXCO5TjDCx2uCTFp627KEno1IGhn8bvLCVzR0VXaomHty8Eroyyl6TcRF80O8Z4N088O1nBSxdLIJbccy2IHaGpDzCYz6A2MzlB4x9JAjwB92Jur%2FSZBOljUlufADPN87DhfZsIdwhTrUiyKMqDZida4Mxwvf44LvcJOfbrIpOrHEIQv8kipTz8%2FMKGCwj3s4vZa2X4ZQa84E2GlcEmKw0HI5YlvGA1sUwoAVYTiGbug3CX%2B12k0cM9ohfyI%2FYi3NfFD9C8GQ9Zx%2BIzIXLAqSdgu%2B755pvBGxQW4tX2a3TigIY%2B7lOr24%2FgbVVinyQvJLVeImMAV9maUOGsukOtEZowFyCMrtobX9kCpkhfcg8WkEDHNfjnATeBh4B%2Fv40dCjz83CJNOn0u4P2NoLQeFR%2BudcD2DBE5D7LX2WXzR1oalvUSGm0oBuPYI2ftWQ2dDhPhFQuFt6mkI6Q0X7SCfYXFB9S7f5hpGGjuKHLIbSFAifP4pj1ZZGlxuclpMYyKF2zP8ZvqvX04OerT17R9pqcSNvBZJt9iTl4AQWV9hCUGeVmd%2F%2BBN3%2BLDfBUn8ESVii1MBJSRMowhbHI2QY6lwGYFfE0lsWpL%2F98w7uqKepVLkbrcLse7jAMLgb%2FJPUTLG83WnVeE%2BR48%2FJ2qxGL2NcxANsXDdhgF8n4DuXG60QbiHyplu1cdq6YsEMpGR%2FnFWfmgJDaRYdO1h81hy%2BMpsT02M%2Bx11y02CPzMNN%2FwVaYq19AWx9G58fuv640rliBfy7GPwFA9%2BO%2BwhKARvzU3CVsS4SruZCv&X-Amz-Signature=27ea3536bbe7f410ce9f28512008b2cb3b56b2f8b644184bf0caa5ebc211980c&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=af6fffa48e59bb04&x-notion-source=api)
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

