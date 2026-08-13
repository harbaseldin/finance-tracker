# Finance Tracker

A full-stack personal finance tracking application built to help users record, manage, and analyze their spending.

## Overview

Finance Tracker is a full-stack web application that allows users to create and manage financial transactions through a React-based frontend connected to a FastAPI backend and PostgreSQL database.

The project was built to gain practical experience with full-stack development, REST APIs, database management, frontend development, and connecting multiple technologies into a single application.

## Features

* Add financial transactions
* Delete transactions
* Edit transactions
* Categorize transactions
* View total spending
* View average spending
* Display transactions in an organized dashboard
* Color-coded transaction categories
* Responsive and styled dashboard interface
* REST API for transaction management
* Persistent PostgreSQL database storage

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Axios
* CSS

### Backend

* Python
* FastAPI
* SQLAlchemy
* Uvicorn
* Pydantic

### Database

* PostgreSQL
* pgAdmin 4

### Development Tools

* Git
* GitHub
* PyCharm
* Visual Studio Code

## Project Structure

```text
finance-tracker/
│
├── backend/
│   ├── routes/
│   │   ├── __init__.py
│   │   └── transactions.py
│   ├── database.py
│   ├── main.py
│   └── models.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   └── Dashboard.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── Transaction.ts
│   │   ├── App.css
│   │   ├── App.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## API

The backend provides REST API endpoints for managing transactions.

| Method   | Endpoint             | Description               |
| -------- | -------------------- | ------------------------- |
| `GET`    | `/transactions`      | Retrieve all transactions |
| `POST`   | `/transactions`      | Create a new transaction  |
| `DELETE` | `/transactions/{id}` | Delete a transaction      |

The API also provides interactive documentation through FastAPI's Swagger UI.

When the backend is running, the documentation can be accessed at:

```text
http://127.0.0.1:8000/docs
```

## Getting Started

### Prerequisites

Make sure the following are installed:

* Python 3.13+
* Node.js
* PostgreSQL
* Git

### 1. Clone the Repository

```bash
git clone https://github.com/harbaseldin/finance-tracker.git
cd finance-tracker
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
py -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install the required Python packages:

```bash
pip install fastapi uvicorn sqlalchemy psycopg2-binary
```

### 3. Database Setup

Create a PostgreSQL database named:

```text
finance_tracker
```

Configure the database connection using the project's environment variables.

**Do not commit your `.env` file to GitHub.**

The `.gitignore` file is configured to keep sensitive environment variables and local development files out of the repository.

### 4. Start the Backend

From the `backend` directory:

```bash
uvicorn main:app --reload
```

The API should be available at:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Start the Frontend

Open a second terminal and navigate to the frontend:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend should then be available at:

```text
http://localhost:5173
```

## Development

The application uses a three-layer architecture:

```text
React / TypeScript
       │
       │ Axios / HTTP
       ▼
FastAPI Backend
       │
       │ SQLAlchemy
       ▼
PostgreSQL Database
```

The frontend communicates with the FastAPI backend through HTTP requests. The backend handles API requests and database operations, while PostgreSQL provides persistent storage for transaction data.

## What I Learned

Building this project provided hands-on experience with:

* Full-stack application development
* React and TypeScript
* Building REST APIs with FastAPI
* Python backend development
* PostgreSQL database design and management
* SQLAlchemy ORM
* API communication with Axios
* CORS configuration
* Git and GitHub version control
* Debugging frontend/backend communication
* Managing Python virtual environments
* Organizing a multi-folder software project

## Future Improvements

Planned improvements include:

* User authentication and accounts
* Monthly spending summaries
* Spending charts and visualizations
* Budget tracking
* Date-based transaction filtering
* Search and sorting
* Improved transaction editing
* Deployment to a cloud platform
* Automated testing
* Improved mobile responsiveness

## Author

**Eldin Harbas**

Computer Science & Mathematics student at Christopher Newport University.

Interested in software engineering and data-focused technology.

---

## License

This project is currently for educational and portfolio purposes.
