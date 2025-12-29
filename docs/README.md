# AI-Powered LMS

## Overview
This is a full-stack Learning Management System with AI capabilities.

## Architecture
- **Backend**: Spring Boot (Java 17) - Port 8080
- **Frontend**: Angular (v17+) - Port 4200
- **ML Service**: FastAPI (Python 3.9+) - Port 9000
- **Database**: MySQL - Port 3306

## Prerequisites
- Java 17+
- Node.js 18+ & npm
- Python 3.9+
- MySQL 8.0+

## Setup & Run

### 1. Database
1. Create database `lmsdb`.
2. Run SQL scripts in `sql/` folder (V1 and V2) or let Flyway/Hibernate handle it (configured to update).

### 2. Backend (Spring Boot)
```bash
cd backend-springboot
mvn spring-boot:run
```

### 3. ML Service (FastAPI)
```bash
cd ml-service-python
pip install -r requirements.txt
uvicorn main:app --port 9000 --reload
```

### 4. Frontend (Angular)
```bash
cd frontend-angular
npm install
npm start
```

## Features
- User Authentication (JWT)
- Course Management
- Assessments (MCQ, Short Answer)
- AI Grading & Feedback
- Analytics
