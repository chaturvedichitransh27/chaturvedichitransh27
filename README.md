<p align="center">
  <a href="https://chaturvedichitransh27.github.io/chaturvedichitransh27/portfolio/"><img src="./docs/assets/banner.svg" alt="Chitransh Chaturvedi — Backend Engineering, API Performance, and Scalable Systems. Open to internships." width="100%"></a>
</p>

<p align="center">
<a href="https://chaturvedichitransh27.github.io/chaturvedichitransh27/portfolio/"><img src="https://img.shields.io/badge/Portfolio-Visit%20Website-2563EB?style=for-the-badge" alt="Visit my portfolio"></a>
<a href="https://chaturvedichitransh27.github.io/chaturvedichitransh27/assets/Chitransh_Chaturvedi_Resume.pdf"><img src="https://img.shields.io/badge/Download%20R%C3%A9sum%C3%A9-PDF-0D9488?style=for-the-badge" alt="Download résumé PDF"></a>
<a href="https://linkedin.com/in/chitransh-chaturvedi-63598935a"><img src="https://img.shields.io/badge/LinkedIn-Connect-1678B9?style=for-the-badge&logo=linkedin&logoColor=white" alt="Connect on LinkedIn"></a>
</p>

## Explore my projects

I’m Chitransh, a computer science student building Python and Django backends. I’m interested in what users actually wait for, from database connections to slow API requests.

| Project | What to look for | Try it |
| --- | --- | --- |
| [Sentinel](https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/sentinel.md) | How a request timer missed the cost of monitoring | [Simulated dashboard](https://sentinel-django-mjaz.onrender.com/) |
| [BuildCU](https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/buildcu.md) | How we helped students find teammates through their work · 350+ registered users | [Browse projects](https://buildcu.in/projects/) |
| [CREO](https://github.com/chaturvedichitransh27/CREO) | How a brief becomes a ranked shortlist · Top 8 of 800 teams | [Explore portfolios](https://creo-0rfd.onrender.com/creators/) |
| [VivaBot](https://github.com/chaturvedichitransh27/VivaBot) | How a project report becomes a practice oral exam | [Try the sample](https://github.com/chaturvedichitransh27/VivaBot#sample-report) |
| [Order Detector](https://github.com/chaturvedichitransh27/Order-detector) | How a reviewer can trace a score back to individual rules | [Change a score](https://chaturvedichitransh27.github.io/chaturvedichitransh27/order-detector/) |

Sentinel and BuildCU have public walkthroughs and private source code. VivaBot and Order Detector link to my forks of [Aahana Singh’s repositories](https://github.com/aahanasingh819-collab).

<img src="./docs/assets/about.svg" width="100%" alt="About me: computer science undergraduate building reliable backend systems. BuildCU reached 350+ registered users; CREO placed in the top 8 of 800 teams at ByteXL hacXLerate in Hyderabad. Sentinel focuses on API latency.">

## Featured engineering work

<a href="https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/sentinel.md"><img src="./docs/assets/sentinel-panel.svg" width="100%" alt="Sentinel — Django request monitoring. Isolated connection-reuse benchmark: 82.4% lower monitoring overhead, from 78.15 ms to 13.77 ms. 78,961 records preserved during migration; 50 simulated users in a historical load test."></a>

The middleware stopped its timer before it sent the monitoring record. The user was still waiting. I traced that gap to the delivery path and measured **52.51 ms** on average just to open a database connection in a threaded diagnostic. In a separate, single-threaded test, reusing a connection cut recording overhead from **78.15 ms to 13.77 ms**. The effect under concurrent traffic is still an open question.

[Read the benchmark](https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/sentinel.md) · [Simulated dashboard](https://sentinel-django-mjaz.onrender.com/)

## Project highlights

<a href="https://buildcu.in/"><img src="./docs/assets/buildcu-panel.svg" width="100%" alt="BuildCU: live student collaboration platform, co-built with Django and PostgreSQL, 350+ registered users. Authentication, data models, deployment and production debugging."></a>
<p align="right"><a href="https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/buildcu.md">How we built it ↗</a> · <a href="https://buildcu.in/projects/">Browse projects ↗</a></p>

<a href="https://github.com/chaturvedichitransh27/CREO"><img src="./docs/assets/creo-panel.svg" width="100%" alt="CREO: creative talent marketplace. Backend APIs, database models, up to 11 weighted matching criteria and Gemini-assisted briefs. Top 8 of 800 teams at ByteXL hacXLerate, Hyderabad."></a>
<p align="right"><a href="https://creo-0rfd.onrender.com/">Live demo ↗</a> · <a href="https://github.com/chaturvedichitransh27/CREO">Source code ↗</a></p>

<a href="https://github.com/chaturvedichitransh27/VivaBot"><img src="./docs/assets/vivabot-panel.svg" width="100%" alt="VivaBot: AI-generated viva questions, evaluation and saved results from reports."></a>
<p align="right"><a href="https://vivabot-yn83.onrender.com/">Live demo ↗</a> · <a href="https://github.com/chaturvedichitransh27/VivaBot">Source code ↗</a></p>

<a href="https://github.com/chaturvedichitransh27/Order-detector"><img src="./docs/assets/order-panel.svg" width="100%" alt="Order Detector: rule-based risk scoring with explainable signals and optional Gemini summaries."></a>
<p align="right"><a href="https://chaturvedichitransh27.github.io/chaturvedichitransh27/order-detector/">Try the scoring rules ↗</a> · <a href="https://github.com/chaturvedichitransh27/Order-detector">Source code ↗</a></p>

## Skills and learning

<img src="./docs/assets/toolkit-panel.svg" width="100%" alt="Backend: Python, Django, Django REST Framework, PostgreSQL, REST APIs. Performance and infrastructure: Redis, Celery, Docker, Locust, Git. Currently learning embeddings, retrieval, evaluation, and scalable system design.">

<p align="center">
<a href="https://github.com/chaturvedichitransh27/CREO/actions/workflows/django.yml"><img src="https://github.com/chaturvedichitransh27/CREO/actions/workflows/django.yml/badge.svg" alt="CREO Django checks"></a>
<a href="https://github.com/chaturvedichitransh27/VivaBot/actions/workflows/django.yml"><img src="https://github.com/chaturvedichitransh27/VivaBot/actions/workflows/django.yml/badge.svg" alt="VivaBot Django checks"></a>
<a href="https://github.com/chaturvedichitransh27/Order-detector/actions/workflows/django.yml"><img src="https://github.com/chaturvedichitransh27/Order-detector/actions/workflows/django.yml/badge.svg" alt="Order Detector Django checks"></a>
</p>

<a href="https://chaturvedichitransh27.github.io/chaturvedichitransh27/portfolio/"><img src="./docs/assets/footer-panel.svg" width="100%" alt="Measure first. Find the bottleneck. Improve. Verify. Explore the complete portfolio."></a>
