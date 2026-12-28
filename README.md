<p align="center">
  <img src="./docs/assets/banner.svg" alt="Chitransh Chaturvedi — backend engineering and API performance" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/chaturvedichitransh27/chaturvedichitransh27/raw/refs/heads/main/docs/assets/Chitransh_Chaturvedi_Resume.pdf"><img alt="Download résumé PDF" src="https://img.shields.io/badge/Download%20R%C3%A9sum%C3%A9-PDF-0D9488?style=for-the-badge"></a>
  <a href="https://linkedin.com/in/chitransh-chaturvedi-63598935a"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-Connect-1678B9?style=for-the-badge&logo=linkedin&logoColor=white"></a>
  <a href="https://sentinel-django-mjaz.onrender.com/#engineering"><img alt="Sentinel engineering case study" src="https://img.shields.io/badge/Sentinel-Case%20study-7C3AED?style=for-the-badge"></a>
</p>

## About me

I'm a computer science undergraduate at Chandigarh University, focused on making backend systems **faster, more reliable and easier to operate**. I enjoy measuring performance, understanding database behavior and building products people actually use.

- Co-built **BuildCU**, a student platform with **350+ registered users**.
- Built **Sentinel** to understand API latency and monitoring overhead.
- Placed in the **top 8 of 800 teams** at ByteXL hacXLerate in Hyderabad with CREO.
- Currently learning scalable system design and AI engineering: embeddings, retrieval and evaluation.

**Seeking backend / software engineering internships.**

## Featured engineering work

### Sentinel · API monitoring and performance

| Performance result | Data migration | Load test |
| :---: | :---: | :---: |
| **78.15 ms → 13.77 ms** | **78,961 records** | **50 simulated users** |
| 82.4% lower monitoring overhead in an isolated connection-reuse benchmark | Preserved during backward-compatible UUID migration | Historical Locust scenario |

Sentinel collects request timings, response status codes and errors through a Python SDK and Django REST API, storing records in PostgreSQL. I profiled the request path and found that opening database connections was a major cost (52.51 ms on average in the threaded diagnostic run).

The 82.4% reduction is from a separate isolated benchmark, **not** a measured production-wide API latency reduction. I'm working toward validating the improvement under concurrent traffic.

[**Read the engineering case study →**](https://sentinel-django-mjaz.onrender.com/#engineering) · [Live dashboard](https://sentinel-django-mjaz.onrender.com/)

### Other projects

| Project | Engineering contribution | Explore |
| :--- | :--- | :--- |
| **BuildCU** | Co-built a Django/PostgreSQL student collaboration platform; authentication, database models, deployment and production debugging. 350+ registered users. | [Live platform](https://buildcu.in/) |
| **CREO** | Backend APIs and database models for a creator marketplace. Seven weighted portfolio-matching criteria; Gemini assists with drafting briefs. Top 8 of 800 teams at ByteXL hacXLerate. | [Source](https://github.com/chaturvedichitransh27/CREO) · [Demo](https://creo-0rfd.onrender.com/) |
| **VivaBot** | Report-based viva practice; AI-generated questions, evaluation and saved results. | [Source](https://github.com/chaturvedichitransh27/VivaBot) · [Demo](https://vivabot-yn83.onrender.com/) |
| **Order Detector** | Rule-based order risk scoring with explainable signals and optional Gemini summaries. | [Source](https://github.com/chaturvedichitransh27/Order-detector) |

## Engineering toolkit

**Backend**

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-146B4B?style=flat-square&logo=django&logoColor=white)
![REST APIs](https://img.shields.io/badge/REST_APIs-0F766E?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

**Performance and infrastructure**

![Redis](https://img.shields.io/badge/Redis-CB3837?style=flat-square&logo=redis&logoColor=white)
![Celery](https://img.shields.io/badge/Celery-478B3D?style=flat-square&logo=celery&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Locust](https://img.shields.io/badge/Locust-587F31?style=flat-square)
![Git](https://img.shields.io/badge/Git-DD4C35?style=flat-square&logo=git&logoColor=white)

Load testing · Connection reuse · Query profiling · Caching · System design

## Project checks

[![CREO Django checks](https://github.com/chaturvedichitransh27/CREO/actions/workflows/django.yml/badge.svg)](https://github.com/chaturvedichitransh27/CREO/actions/workflows/django.yml)
[![VivaBot Django checks](https://github.com/chaturvedichitransh27/VivaBot/actions/workflows/django.yml/badge.svg)](https://github.com/chaturvedichitransh27/VivaBot/actions/workflows/django.yml)
[![Order Detector Django checks](https://github.com/chaturvedichitransh27/Order-detector/actions/workflows/django.yml/badge.svg)](https://github.com/chaturvedichitransh27/Order-detector/actions/workflows/django.yml)

---

<p align="center"><strong>Measure first. Find the bottleneck. Improve. Verify.</strong></p>
