# Complete flow of MSK-Kafka-CP schema


## How we were before the Apache Kafka:
This image or design explains in detail what we were and how it was hard to make the same flow as we are doing today with the Apache Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/4400a874-b948-4e43-95e6-135e4a0836f4/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466R3IS53JU%2F20261210%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261210T091632Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEEaCXVzLXdlc3QtMiJIMEYCIQDSs0MzotIyEVIDB1rkht37ae%2FqQQAQSEqw3BSm9TU69AIhAKOfK%2BLOxqT1%2BRMEzqbc6GKjE%2FEiLRICh1aD%2FfUrCKxtKv8DCAkQABoMNjM3NDIzMTgzODA1Igyrk4XnjwA8RLafLgcq3AOGHPZhMlJ21EkREgydCxumeJ994JmxeJtL1na%2Bfam%2Fq14O7BcA0K11yCOnbS%2BeXnPWlL8wlcMo07VXPppFBwvrlD%2FWQfyolho1kXcKUgMMVRJyNTHfv0nZDqfwNy6vsnHZbYDnZIeJCp1SAQhybXI4VeRdLjpjZUXZFwPm2VK6DOVnkpAziiieP1Y%2FNAYO8xV0BY4oYgRITghXTD%2BbTkigMyv%2FLsUfTwPQGWggKXEnMHX%2FPJxRes3ighfLdyT4nmrrgymaBwabHt5U6YnH6I4%2B3ZrS%2FqgsgEWVf5grBzJPP4%2FRDwI1gK1KtCZQj6lC1KhoJJhgst7eOzg64OtgtDxxnwDJBJVhr9aZRmS%2Fj2iXs%2FZvJJ%2B5VltO6Vt99dwwgcHgnMaqV5wNiCO8Kx4lTnuN%2F64%2F%2BVch%2BypnN2bv%2Byx8FwJ8HyZO8gA9y7tbrXL7zbfCEMQLn8QGEkBVddOgEzdE%2B20Jn5UTESNNIdcM4TfnTKIqXCBQOhD012vjD7av%2FtVhMtAysDhai7ly5bn7VVxJ%2BPrsfv9RrBsgKGwWn%2Biw%2BuFCDDAPGHOfT2pbOVRbL%2FNYBXh4ogspUWNwYRyK1rGdyjsFLjxyTPp6iY0BkgYExPdY2488LysGfNwsdTDmwunYBjqkAXjlkxfFCCJ0HTCW2GFv0H5B3XCHMAYYI%2BD9gNlX90HM312l1y%2Bi3yw%2Bu4ZHfk%2B4G9U4epKrMWVidBBRJDMUJRE3BIh4aiG11z5BS711CJZISfR8jQFJ0iU7sEjF2XvplNoDkeasiCpOBns4ah1is86wHRizeuLbvjI3AWPCcYtFD4yjXIWBqX8x165OlAYTujiwj%2FEnOLPL5zXwZAdphlNPKgiv&X-Amz-Signature=8fa19537df4568ae9ce8d8ee84f3f1b8def8a71d17aeba1ecd7e18d06452871d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)

Possible problems:
1. **Tight coupling:** Order Service needs to know which services it must call.
1. **Dependency:** If Payment Service is down, the direct call can fail.
1. **Performance:** Order Service may need to wait for multiple services to respond.
1. **Scalability:** Adding a new service means changing the order service to call it.
1. **Failure handling:** You need to handle retries, timeouts, and failed requests.

## **How does Kafka solve this problem?**
Instead of directly calling every service, Order Service publishes an event to Kafka.
![image](https://prod-files-secure.s3.us-west-2.amazonaws.com/2829f2a9-3248-817e-832a-00036f0016c8/9dda05c5-556e-44d6-845c-852f6235087a/image.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466R3IS53JU%2F20261210%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261210T091632Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEEEaCXVzLXdlc3QtMiJIMEYCIQDSs0MzotIyEVIDB1rkht37ae%2FqQQAQSEqw3BSm9TU69AIhAKOfK%2BLOxqT1%2BRMEzqbc6GKjE%2FEiLRICh1aD%2FfUrCKxtKv8DCAkQABoMNjM3NDIzMTgzODA1Igyrk4XnjwA8RLafLgcq3AOGHPZhMlJ21EkREgydCxumeJ994JmxeJtL1na%2Bfam%2Fq14O7BcA0K11yCOnbS%2BeXnPWlL8wlcMo07VXPppFBwvrlD%2FWQfyolho1kXcKUgMMVRJyNTHfv0nZDqfwNy6vsnHZbYDnZIeJCp1SAQhybXI4VeRdLjpjZUXZFwPm2VK6DOVnkpAziiieP1Y%2FNAYO8xV0BY4oYgRITghXTD%2BbTkigMyv%2FLsUfTwPQGWggKXEnMHX%2FPJxRes3ighfLdyT4nmrrgymaBwabHt5U6YnH6I4%2B3ZrS%2FqgsgEWVf5grBzJPP4%2FRDwI1gK1KtCZQj6lC1KhoJJhgst7eOzg64OtgtDxxnwDJBJVhr9aZRmS%2Fj2iXs%2FZvJJ%2B5VltO6Vt99dwwgcHgnMaqV5wNiCO8Kx4lTnuN%2F64%2F%2BVch%2BypnN2bv%2Byx8FwJ8HyZO8gA9y7tbrXL7zbfCEMQLn8QGEkBVddOgEzdE%2B20Jn5UTESNNIdcM4TfnTKIqXCBQOhD012vjD7av%2FtVhMtAysDhai7ly5bn7VVxJ%2BPrsfv9RrBsgKGwWn%2Biw%2BuFCDDAPGHOfT2pbOVRbL%2FNYBXh4ogspUWNwYRyK1rGdyjsFLjxyTPp6iY0BkgYExPdY2488LysGfNwsdTDmwunYBjqkAXjlkxfFCCJ0HTCW2GFv0H5B3XCHMAYYI%2BD9gNlX90HM312l1y%2Bi3yw%2Bu4ZHfk%2B4G9U4epKrMWVidBBRJDMUJRE3BIh4aiG11z5BS711CJZISfR8jQFJ0iU7sEjF2XvplNoDkeasiCpOBns4ah1is86wHRizeuLbvjI3AWPCcYtFD4yjXIWBqX8x165OlAYTujiwj%2FEnOLPL5zXwZAdphlNPKgiv&X-Amz-Signature=43d4f396def1a207e209aa7124af3fdc66f508d0f069115f20f83b9bf0e2176d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject)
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

