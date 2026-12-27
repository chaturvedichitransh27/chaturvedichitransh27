# Chitransh Chaturvedi

I’m a computer science student focused on **backend engineering, API latency and reliability**. I build with Python, Django and PostgreSQL, and I’m learning how to measure, diagnose and reduce performance bottlenecks. I’m looking for a backend engineering internship.

[Sentinel engineering notes](https://sentinel-django-mjaz.onrender.com/#engineering) · [BuildCU](https://buildcu.in/) · [LinkedIn](https://linkedin.com/in/chitransh-chaturvedi-63598935a)

## Sentinel · What did the timer miss?

I built a monitoring tool for Django apps. Its timer stopped before the SDK sent each record, but the user still had to wait for that network call.

| Experiment | What I learned |
| --- | --- |
| Locust load test with 50 simulated users | Monitoring added an estimated **80 ms per request** after adjusting for the mix of endpoints. |
| Separate single-threaded benchmark | Reusing a PostgreSQL connection cut average recording overhead from **78.15 ms to 13.77 ms**. |

Profiling identified database connection setup as a major contributor (52.51 ms on average in the threaded diagnostic run). Connection reuse reduced measured overhead by **82.4% in the isolated test** — not an 82.4% reduction in production API latency. My next step is testing that approach under concurrent traffic.

I also worked on a staged UUID identity migration to keep existing API credentials and monitoring records compatible. The migration verification preserved 78,961 existing records.

[Explore the dashboard](https://sentinel-django-mjaz.onrender.com/) · [Read the engineering notes and experiment limits](https://sentinel-django-mjaz.onrender.com/#engineering)

## Projects with teammates

### [BuildCU](https://buildcu.in/) · Student collaboration

A teammate and I built a platform where students publish projects and find people by skill. We worked together on authentication, database models, deployment and production fixes. **350+ registered accounts.**

### [CREO](https://github.com/chaturvedichitransh27/CREO) · Creator marketplace

I worked on the backend APIs and data models. Python ranks creator portfolios against seven weighted criteria, with the score explained by individual matching rules. Gemini helps brands draft briefs. Our team placed in the **top 8 of 800 teams** at ByteXL hacXLerate. [Explore the marketplace](https://creo-0rfd.onrender.com/)

### [VivaBot](https://github.com/chaturvedichitransh27/VivaBot) · Viva practice

Students can turn a project report into a practice oral exam, review feedback and revisit past answers. [Try a practice session](https://vivabot-yn83.onrender.com/)
