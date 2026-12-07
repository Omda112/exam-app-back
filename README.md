# Exam App — Backend

A REST API for managing diplomas, exams, and examination questions, built with Node.js, Express.js, and MongoDB.

## Project Background

This backend was independently developed as an extension of the Exam App project during the Elevate training program.

The original project relied on a provided backend API. Due to limitations and data inconsistencies in that service, I developed a custom backend for examination-related functionality while maintaining compatibility with the existing frontend data contracts.

Authentication and account management remain handled by the original Elevate API.

## Features

- Diploma creation and retrieval.
- Exam creation and retrieval by diploma.
- Individual and bulk question creation.
- Question retrieval by exam.
- Paginated API responses.
- Input validation and answer normalization.
- MongoDB document relationships.
- Compound indexing for exam question queries.
- Database connection caching.
- Serverless deployment configuration for Vercel.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Data modeling and database operations |
| dotenv | Environment configuration |
| CORS | Cross-origin request handling |
| Vercel | Serverless deployment |

## API Endpoints

### Diplomas

| Method | Endpoint | Description |
|---|---|---|
| GET | `/diplomas` | Retrieve paginated diplomas |
| POST | `/diplomas/add` | Create a diploma |

### Exams

| Method | Endpoint | Description |
|---|---|---|
| GET | `/exams/:subjectId` | Retrieve exams for a diploma |
| POST | `/exams/add` | Create an exam |

### Questions

| Method | Endpoint | Description |
|---|---|---|
| GET | `/questions` | Retrieve questions with optional exam filtering |
| POST | `/questions/add` | Create an individual question |
| POST | `/questions/bulk` | Create multiple questions in one request |

## Database Design

The database consists of three primary models:

| Model | Description |
|---|---|
| Diploma | Educational subject, icon, and question count |
| Exam | Exam title, duration, question count, status, and diploma reference |
| Question | Question text, answer options, correct answer, and exam reference |

### Relationships

```text
Diploma
   │
   └── One-to-Many → Exam
                        │
                        └── One-to-Many → Question
```

Questions can also contain a direct reference to a diploma.

## Engineering Highlights

### API Contract Compatibility

The API responses were designed to match the existing frontend expectations, allowing examination-related functionality to use the custom backend without requiring extensive frontend changes.

### Bulk Question Insertion

The bulk insertion endpoint:

- Verifies that the associated exam exists.
- Normalizes answer options into a consistent structure.
- Validates required question fields.
- Ensures that the correct answer matches an available option.
- Collects validation failures.
- Inserts valid questions using Mongoose's `insertMany` operation.

### Database Indexing

A compound index supports question retrieval by exam and creation date.

```javascript
QuestionSchema.index({
  exam: 1,
  createdAt: -1
});
```

### Database Connection Management

A cached MongoDB connection is used to support connection reuse across requests within the same serverless runtime.

### Serverless Deployment

The Express application includes a dedicated serverless entry point and routing configuration for Vercel.

Deployment-related work included troubleshooting route ordering, application initialization, and request handling.

## Project Structure

```text
exam-app-back/
├── api/
│   └── index.js
├── src/
│   ├── DB/
│   │   ├── models/
│   │   │   ├── diploma.model.js
│   │   │   ├── exam.model.js
│   │   │   └── question.model.js
│   │   └── connectionDB.js
│   ├── modules/
│   │   ├── exams/
│   │   ├── questions/
│   │   └── users/
│   ├── app.controller.js
│   └── app.js
├── index.js
├── package.json
└── vercel.json
```

## Live API

The backend is deployed on Vercel.

**Base URL:** https://exam-app-back-iota.vercel.app

### Try the API

- [Server status](https://exam-app-back-iota.vercel.app/)
- [Get diplomas](https://exam-app-back-iota.vercel.app/diplomas?page=1&limit=6)
- [Get questions](https://exam-app-back-iota.vercel.app/questions?page=1&limit=10)

These read-only endpoints can be accessed directly from a browser or tested using Postman. The root endpoint has been confirmed to respond; database-backed endpoints have not been independently verified.

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB
- Vercel CLI for local serverless development

### Installation

```bash
git clone https://github.com/Omda112/exam-app-back.git
cd exam-app-back
npm ci
```

### Environment Variables

Create a local `.env` file:

```env
MONGODB_URI=your_mongodb_connection_string
```

Use your own database credentials. Never commit sensitive environment variables to a public repository.

### Local Development

The current application is configured for serverless execution rather than a standalone HTTP listener.

To emulate the Vercel environment locally:

```bash
npx vercel dev
```

The local setup has not been tested as part of this documentation review.

## Project Status

This backend is an educational portfolio project, not a production-ready examination service.

The current implementation focuses on educational content retrieval and creation. Server-side examination grading, persistent exam attempts, update and delete operations, and comprehensive authentication and authorization are outside the implemented scope.

## Related Repository

[Exam App — Frontend](https://github.com/Omda112/examm-app)

## Author

**Emad Ehab**

- [GitHub](https://github.com/Omda112)
- [LinkedIn](https://www.linkedin.com/in/emad-ehab-57a34a282/)
