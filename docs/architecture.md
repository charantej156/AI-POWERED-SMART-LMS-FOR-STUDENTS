# System Architecture

## High-Level Architecture

```mermaid
graph TD
    subgraph Client
        AngularApp[Angular Frontend (localhost:4200)]
    end

    subgraph Backend
        SpringBoot[Spring Boot Backend (localhost:8080)]
        MySQL[(MySQL Database (localhost:3306))]
    end

    subgraph ML_Service
        FastAPI[FastAPI ML Service (localhost:9000)]
    end

    AngularApp -->|REST API / JWT| SpringBoot
    SpringBoot -->|JPA / Hibernate| MySQL
    SpringBoot -->|WebClient / REST| FastAPI
    FastAPI -->|Read Data (Optional)| MySQL
```

## Database Schema (ER Diagram)

```mermaid
erDiagram
    USERS ||--o{ ROLES : has
    USERS ||--o{ COURSE_ENROLLMENTS : enrolls
    USERS ||--o{ COURSES : instructs
    USERS ||--o{ SUBMISSIONS : submits
    USERS ||--o{ ACTIVITY_LOGS : generates

    COURSES ||--o{ COURSE_ENROLLMENTS : has
    COURSES ||--o{ ASSESSMENTS : contains
    COURSES ||--o{ ACTIVITY_LOGS : related_to

    ASSESSMENTS ||--o{ QUESTIONS : contains
    ASSESSMENTS ||--o{ SUBMISSIONS : receives

    QUESTIONS ||--o{ OPTIONS : has
    QUESTIONS ||--o{ SUBMISSIONS : answered_in

    SUBMISSIONS ||--o{ GRADES : receives
    SUBMISSIONS ||--o{ FEEDBACKS : receives

    MODEL_RUNS ||--o{ PREDICTIONS : generates
    USERS ||--o{ PREDICTIONS : subject_of
```
