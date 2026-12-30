[← All projects](https://github.com/chaturvedichitransh27/chaturvedichitransh27#explore-my-projects) · [Open the simulated dashboard](https://sentinel-django-mjaz.onrender.com/) · [Hosted engineering notes](https://sentinel-django-mjaz.onrender.com/#engineering)

# Sentinel · Where did the extra 80 ms go?

A Django app can report a fast response while its user is still waiting. I found this gap while measuring the cost of Sentinel, a tool I co-built to record API latency, status codes and errors.

## Try the dashboard

Choose **1h** and switch the chart from **Requests** to **P95 latency (ms)**. For each interval, that number is the response time at or below which roughly 95% of requests finished. In **Recent requests**, filter for **5xx** to see the failing endpoints. The demo uses simulated traffic. The measurements below came from separate experiments.

## What the timer missed

1. The Python middleware started a timer and called the Django view.
2. When the view returned, the middleware stopped the timer.
3. The middleware sent a record to Sentinel’s Django REST endpoint. Sentinel wrote it to PostgreSQL.
4. Only then did the client get the response.

The timer missed the wait in step 3. I used Locust to measure from the client’s side.

## Three different measurements

| Experiment | Observation | What it tells us |
| --- | --- | --- |
| 50 simulated users | Mean response time went from 407.93 ms to 510.73 ms | The raw gap was 102.80 ms. One run included more deliberately slow requests. |
| Threaded diagnostic | Opening a database connection took 52.51 ms on average | Connection setup was worth investigating. |
| Single-threaded comparison | Recording took 78.15 ms with a fresh connection and 13.77 ms with reuse | Reusing the connection saved 64.38 ms per record in this test. |

**Why 79.96 ms?** The two load tests had a different mix of endpoints. Comparing the same endpoints and weighting the differences by a common request mix brought the estimate down to **79.96 ms of additional latency**.

**Where does 82.4% come from?** The isolated test saved 64.38 ms out of 78.15 ms. That percentage applies to recording overhead in the sequential test. The effect on end-to-end latency under concurrent load remains unmeasured.

## What I would test next

Repeat the load test with the same mix of requests and the same concurrency, varying only connection reuse. Compare median and P95 response time, error rate and the number of records saved. A faster response would be misleading if monitoring silently lost records.

The source and staff dashboard are private. The public demo needs no account.
