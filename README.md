<div align="center">

# Chitransh Chaturvedi

**Backend Engineering · API Performance · System Design**

I build reliable backend systems and enjoy finding out what makes them slow.

[Sentinel](https://sentinel-django-mjaz.onrender.com/#engineering) · [BuildCU](https://buildcu.in/) · [LinkedIn](https://linkedin.com/in/chitransh-chaturvedi-63598935a)

Open to backend engineering internships.

</div>

---

## Featured work

### Sentinel — API monitoring & performance engineering

A Django monitoring system that collects request timings, stores them in PostgreSQL and makes latency and errors visible.

| 78.15 ms → 13.77 ms | 78,961 records | 50 simulated users |
| :---: | :---: | :---: |
| **82.4%** lower recording overhead in an isolated connection-reuse benchmark | Preserved during application identity migration | Historical Locust load-test scenario |

I profiled the request path and found that opening database connections was a major cost: **52.51 ms** on average in the threaded diagnostic run. I measured connection reuse in a separate single-threaded experiment and worked on a backward-compatible UUID migration.

The 82.4% result is specific to that isolated benchmark, not a measured production-wide API latency reduction. My next step is validating performance under concurrent traffic.

`Python` · `Django` · `PostgreSQL` · `Locust`

[Engineering case study](https://sentinel-django-mjaz.onrender.com/#engineering) · [Dashboard](https://sentinel-django-mjaz.onrender.com/)

---

### Other projects

| Project | What I built | Explore |
| :--- | :--- | :--- |
| **BuildCU** | Co-built a student project and collaboration platform with **350+ registered accounts**. Worked on authentication, database models, deployment and production fixes. | [Live platform](https://buildcu.in/) |
| **CREO** | Backend APIs and data models for a creator marketplace. Seven weighted portfolio-matching criteria; Gemini assists with drafting briefs. Team placed in the **top 8 of 800 teams** at ByteXL hacXLerate. | [Source](https://github.com/chaturvedichitransh27/CREO) · [Demo](https://creo-0rfd.onrender.com/) |
| **VivaBot** | Report-based viva practice with AI-generated questions, evaluation and saved results. | [Source](https://github.com/chaturvedichitransh27/VivaBot) · [Demo](https://vivabot-yn83.onrender.com/) |
| **Order Detector** | Rule-based order risk scoring with explainable signals and optional Gemini summaries. | [Source](https://github.com/chaturvedichitransh27/Order-detector) |

## Engineering toolkit

| Area | Tools & concepts |
| :--- | :--- |
| Backend | Python · Django · Django REST Framework · REST APIs |
| Data | PostgreSQL · Redis · SQL |
| Performance | Locust · Query profiling · Connection reuse · Caching |
| Infrastructure | Docker · Celery · Git · System design |

Currently exploring scalable systems and AI engineering, including embeddings, retrieval and evaluation.

## Automated project checks

[![CREO Django checks](https://github.com/chaturvedichitransh27/CREO/actions/workflows/django.yml/badge.svg)](https://github.com/chaturvedichitransh27/CREO/actions/workflows/django.yml)
[![VivaBot Django checks](https://github.com/chaturvedichitransh27/VivaBot/actions/workflows/django.yml/badge.svg)](https://github.com/chaturvedichitransh27/VivaBot/actions/workflows/django.yml)
[![Order Detector Django checks](https://github.com/chaturvedichitransh27/Order-detector/actions/workflows/django.yml/badge.svg)](https://github.com/chaturvedichitransh27/Order-detector/actions/workflows/django.yml)

---

<div align="center">

**Measure first. Find the bottleneck. Improve. Verify.**

</div>
