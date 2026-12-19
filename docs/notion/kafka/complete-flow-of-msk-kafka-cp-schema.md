# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466W3VIQBX7%2F20261219%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261219T114326Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBoaCXVzLXdlc3QtMiJHMEUCIEUMcBqR8Jg9FaLgtB%2FDY5QTaUVOBowWT7nLT7ciD6P%2FAiEA1i3BaUwHzlQq3Obh2%2Bv2Zrg7nlk0j%2FCxDGzK7n9MOMQqlwQI4%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDLArZ37FAFKWGTQANirrA16IXK7WDzR8MH48AZpWvvzwT7d%2FztNB2RCpZimSo7u%2Ficwh3XKPux4dbbfPChf96%2BxxCvEFXNNcDi5%2FG4GhHdKhVbDlA7Nsv8YQEtD6FQ6doXwb7fcNvYBXzV7CJ2leOnysr%2Fn3JJEqY3DmevKDVsJq%2Fb0rqKYPODzrx9j8iF1q%2F%2BmftAf2FUerdkF1JQJytlLZ49xpD3uNzvHTkjpKK0Zmr%2BH48r3XRv2W3%2FoRqdppZDhXU5WRSrGaNMWtxAG8NalGZ%2BG1iNzY5A%2BIhAudV7QK%2BMiHpMQNs%2BjgezM1U%2Ba9UrCyGG%2BKbdADoLEPWSyWm5IJZfot%2FlWKuKW9BZNwH67DooTmdGEbahKoIV1ESnx1d28C3ASsv464Ohs%2FnqfXRB3yipwvdMnejShnWebBikFYfc8OwgeZcAN2uMe9x9y3RM6TumoLNPhrfwM2%2F5NGs6S3Qg9RvENH%2BQj75OwmrTmCKl1KxZlCUeQLbmnvUIaQHw4ihO9EzKhyAYELLG0V4rDBEmPRPma9%2Fh7HErnZBKVKk9FWXLDWKlborwPpNUAh7KtGGtbnyEqRyP4yruyyMZ%2BFuSWsWvJAT%2B1%2Bbd5U4QSWWBbSuZx3XIgPZVp3Q43hdmynBx3fyFVZe8sYCPHuXlCWBg%2FWqE3weVdxMP%2BqmdkGOpYBjwFtGq4RtVOOLRo19D74plShnEFB%2FL6O%2Bdc3gwxRaa5x8sgb%2BaQBG3%2BxUiYCVNsW07Fi1W8bUkDaQGmJIy7%2BfN2ixWvP57c0he3bfJIWOFXZYrVsDhpPOgDOt9zdXZQXtFpgaJeZjosMulANivcTkYXJ2IszLCM1NJOoGImNN70AYzBM0pt7RR9wb%2BsCQ91v9ICoUCGu&X-Amz-Signature=bbbf4eca7b1f0952c9d680e36e19a3d8e1e456b30d14e8d367855b2db87820f4&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=aeb39c4cf581fefa&x-notion-source=api)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466W3VIQBX7%2F20261219%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261219T114326Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEBoaCXVzLXdlc3QtMiJHMEUCIEUMcBqR8Jg9FaLgtB%2FDY5QTaUVOBowWT7nLT7ciD6P%2FAiEA1i3BaUwHzlQq3Obh2%2Bv2Zrg7nlk0j%2FCxDGzK7n9MOMQqlwQI4%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDLArZ37FAFKWGTQANirrA16IXK7WDzR8MH48AZpWvvzwT7d%2FztNB2RCpZimSo7u%2Ficwh3XKPux4dbbfPChf96%2BxxCvEFXNNcDi5%2FG4GhHdKhVbDlA7Nsv8YQEtD6FQ6doXwb7fcNvYBXzV7CJ2leOnysr%2Fn3JJEqY3DmevKDVsJq%2Fb0rqKYPODzrx9j8iF1q%2F%2BmftAf2FUerdkF1JQJytlLZ49xpD3uNzvHTkjpKK0Zmr%2BH48r3XRv2W3%2FoRqdppZDhXU5WRSrGaNMWtxAG8NalGZ%2BG1iNzY5A%2BIhAudV7QK%2BMiHpMQNs%2BjgezM1U%2Ba9UrCyGG%2BKbdADoLEPWSyWm5IJZfot%2FlWKuKW9BZNwH67DooTmdGEbahKoIV1ESnx1d28C3ASsv464Ohs%2FnqfXRB3yipwvdMnejShnWebBikFYfc8OwgeZcAN2uMe9x9y3RM6TumoLNPhrfwM2%2F5NGs6S3Qg9RvENH%2BQj75OwmrTmCKl1KxZlCUeQLbmnvUIaQHw4ihO9EzKhyAYELLG0V4rDBEmPRPma9%2Fh7HErnZBKVKk9FWXLDWKlborwPpNUAh7KtGGtbnyEqRyP4yruyyMZ%2BFuSWsWvJAT%2B1%2Bbd5U4QSWWBbSuZx3XIgPZVp3Q43hdmynBx3fyFVZe8sYCPHuXlCWBg%2FWqE3weVdxMP%2BqmdkGOpYBjwFtGq4RtVOOLRo19D74plShnEFB%2FL6O%2Bdc3gwxRaa5x8sgb%2BaQBG3%2BxUiYCVNsW07Fi1W8bUkDaQGmJIy7%2BfN2ixWvP57c0he3bfJIWOFXZYrVsDhpPOgDOt9zdXZQXtFpgaJeZjosMulANivcTkYXJ2IszLCM1NJOoGImNN70AYzBM0pt7RR9wb%2BsCQ91v9ICoUCGu&X-Amz-Signature=12ccb1511444f7f74c3ea727dba8d460e2084f892671b9280f4a2879afadd129&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject&x-notion-signing-id=c0d8b2f0385369de&x-notion-source=api)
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

