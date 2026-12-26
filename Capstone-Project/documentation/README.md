# MedCore Hospital Management System — Complete Documentation

Comprehensive technical and submission documentation for the **Wipro TalentNext (WTN) Phase 2 Capstone Project: Hospital Management System (MedCore)**.

---

## Documentation Index

| # | Document | Syllabus Coverage |
| --- | --- | --- |
| 01 | [01 — Project Overview & System Architecture](./01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md) | Capstone Setup & Architecture (Ex 1–5): Problem statement, case study, syllabus mapping, folder structure, diagrams |
| 02 | [02 — Database Design](./02-DATABASE-DESIGN.md) | Database-per-service MySQL 8 schemas, ER diagram, column specs, seed records, execution commands |
| 03 | [03 — Backend Microservices & REST API Catalog](./03-API-AND-MICROSERVICES.md) | Backend Microservices (Ex 1–7): Startup order, REST endpoints, OpenFeign map, Swagger UI, Postman guide |
| 04 | [04 — Security, Eureka & API Gateway](./04-SECURITY-AND-GATEWAY.md) | Communication & Security (Ex 1–7): Eureka discovery, Gateway routes, CORS, HS256 JWT, RBAC matrix, `401`/`403` tests |
| 05 | [05 — Frontend Documentation](./05-FRONTEND-DOCUMENTATION.md) | Frontend Development (Ex 1–7): React 18 + Vite + Tailwind, Clinical Blue & Teal palette, routes, screenshots, JWT handling |
| 06 | [06 — Apache Kafka & Resilience4J](./06-KAFKA-AND-RESILIENCE4J.md) | Kafka & Advanced Features (Ex 1–6): 9 event topics, listener, `HMS_KAFKA_ENABLED`, circuit breakers, fallbacks |
| 07 | [07 — Testing, Debugging & GenAI](./07-TESTING-DEBUGGING-AND-GENAI.md) | Testing, Debugging & GenAI (Ex 1–6): `17/17` JUnit/Mockito results, frontend checklist, API matrix, debugging, GenAI log |
| 08 | [08 — Final Demonstration Guide & Submission Checklist](./08-DEMO-GUIDE-AND-SUBMISSION.md) | Live demo script, demo accounts, rubric traceability matrix, final submission checklist |

---

## Supporting Artifacts

- **Architecture Diagram (SVG):** [`architecture-diagram.svg`](./architecture-diagram.svg)
- **Postman Collection:** [`MedCore-HMS.postman_collection.json`](./MedCore-HMS.postman_collection.json)
- **Docker Compose (MySQL 8.4 + Kafka 3.8 KRaft):** [`docker-compose.yml`](./docker-compose.yml)
- **UI Screenshots:**
  - [`screenshots/landing-hero.png`](./screenshots/landing-hero.png) — Public Homepage (`1440 × 900`)
  - [`screenshots/dashboard-overview.png`](./screenshots/dashboard-overview.png) — Clinical Console Dashboard (`1440 × 900`)

---

## Quick Architecture Preview

![MedCore HMS Microservices Architecture](./architecture-diagram.svg)
