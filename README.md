# SmartQA Nexus

A modern QA tester dashboard built as a creative showcase for GitHub.

## Project concept

SmartQA Nexus is a QA validation platform for automated test teams. It collects test case definitions, stores execution results in MongoDB, and serves both a React/Next frontend and a Spring Boot analytics microservice.

This project is ideal for a portfolio repository because it demonstrates:

- MENN stack: MongoDB, Express, Node.js, and Next.js
- Spring Boot microservice integration
- QA workflow features: test cases, run results, analytics reporting
- Full-stack architecture with a lightweight monorepo setup

## Features

- Express API for test cases and run result storage
- Next.js dashboard for QA metrics, status tiles, and test summaries
- Spring Boot analytics service for quality score and risk insights
- MongoDB-backed data model with test cases, results, and priority metrics

## Getting started

### Prerequisites

- Node.js 20+
- npm
- Java 17+
- Maven
- MongoDB local or cloud URI

### Run the backend

1. Open a terminal in `qa-tester-nexus/backend`
2. Install dependencies: `npm install`
3. Start the Express API: `npm run dev`

### Run the frontend

1. Open a terminal in `qa-tester-nexus/frontend`
2. Install dependencies: `npm install`
3. Start the Next.js app: `npm run dev`

### Run the Spring Boot service

1. Open a terminal in `qa-tester-nexus/spring-service`
2. Run: `mvn spring-boot:run`

### Environment variables

Copy `.env.example` in `backend` and configure `MONGO_URI`.

## Ports

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`
- Spring Boot analytics: `http://localhost:8081`
