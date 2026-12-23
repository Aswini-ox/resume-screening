# 🚀 AI Resume Screening System

### Intelligent Recruitment | AI-Powered Resume Analysis | Smart Candidate Matching

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Python-3.11+-blue?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3.11+-blue?style=for-the-badge\&logo=python\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/Machine-Learning-orange?style=for-the-badge](https://img.shields.io/badge/Machine-Learning-orange?style=for-the-badge)" />
&#x20; \<img src="[https://img.shields.io/badge/NLP-Enabled-purple?style=for-the-badge](https://img.shields.io/badge/NLP-Enabled-purple?style=for-the-badge)" />
\</p>

\<p align="center">
&#x20; \<strong>Transform Recruitment with Artificial Intelligence.\</strong>
&#x20; \<br/>
&#x20; An intelligent resume screening platform designed to simplify hiring, analyze candidate profiles, and support smarter recruitment decisions.
\</p>

---

## 🌟 Overview

The **AI Resume Screening System** is a modern recruitment platform combining Artificial Intelligence, Machine Learning, and Natural Language Processing to streamline resume evaluation.

It helps recruiters organize job opportunities, analyze candidate profiles, identify relevant skills, and explore candidate-matching insights through an interactive dashboard.

## ✨ Key Features

### 🤖 AI-Powered Resume Screening

- Automated resume analysis.
- Resume information extraction and processing.
- Relevant skill and keyword identification.
- Intelligent candidate evaluation.

### 🎯 Smart Candidate Matching

- Compare candidate profiles with job requirements.
- Analyze relevant skills and qualifications.
- Display candidate matching indicators.
- Organize candidates by job relevance.

### 📊 Interactive Analytics Dashboard

- Recruitment overview.
- Candidate statistics.
- Resume screening insights.
- KPI cards and visual indicators.
- Centralized candidate management.

### 💼 Job Management

- Manage job opportunities.
- View job requirements.
- Organize recruitment information.
- Connect resumes with relevant job positions.

### 🧠 Machine Learning Integration

- Natural Language Processing.
- Text preprocessing.
- Machine learning-based analysis.
- Feature extraction and classification.

### ⚙️ Application Architecture

- REST API communication.
- Modular React components.
- Backend service separation.
- Database integration.
- Kubernetes deployment configuration.

---

## 🛠️ Technology Stack

| Category         | Technologies            |
| ---------------- | ----------------------- |
| Frontend         | React.js, JavaScript    |
| Styling          | Tailwind CSS            |
| Build Tool       | Vite                    |
| Backend          | Python, FastAPI         |
| Machine Learning | Scikit-learn            |
| NLP              | Text Processing, TF-IDF |
| Database         | PostgreSQL              |
| Caching          | Redis                   |
| API              | REST API                |
| Containerization | Docker                  |
| Orchestration    | Kubernetes              |
| Version Control  | Git, GitHub             |

---

## 🏗️ System Architecture

```text
                 AI RESUME SCREENING SYSTEM
                            |
             +--------------+--------------+
             |                             |
          FRONTEND                      BACKEND
             |                             |
        React + Vite                    FastAPI
             |                             |
        Dashboard UI                REST API Services
             |                             |
       Resume Management           Resume Processing
             |                             |
             +--------------+--------------+
                            |
                     NLP + TF-IDF
                            |
                  Candidate Matching
                            |
                    Analysis Results
                            |
                 +----------+----------+
                 |                     |
             PostgreSQL              Redis
```

---

## 📂 Project Structure

```text
resume-screening/
│
├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Jobs.jsx
│   │   │   ├── Overview.jsx
│   │   │   ├── Resumes.jsx
│   │   │   └── Train.jsx
│   │   ├── styles/
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── k8s/
│   ├── 00-namespace.yaml
│   ├── 01-postgres.yaml
│   ├── 02-redis.yaml
│   ├── 03-backend.yaml
│   ├── 04-frontend.yaml
│   └── README.md
│
├── README.md
└── .gitignore
```

---

## ⚡ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Aswini-ox/resume-screening.git
cd resume-screening
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend using the actual FastAPI entry point configured in the project.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in the terminal.

### 4. API Documentation

Once the backend is running, access:

`http://localhost:8000/docs`

*Configure the required environment variables and database services before launching the application.*

---

## 🔐 Security & Reliability

- Environment-based configuration.
- API request validation.
- Structured backend architecture.
- Database integration.
- Container deployment configuration.
- Separation of frontend and backend services.

Never commit credentials, private API keys, or production database passwords.

---

## 🚀 Future Enhancements

- Advanced resume parsing using NLP.
- Deep learning-based candidate matching.
- AI-powered interview question generation.
- Automated candidate ranking.
- Explainable AI for recruitment decisions.
- Multi-format resume support.
- Cloud deployment and scalability.
- Advanced recruitment analytics.

---

## 🎯 Project Goals

Demonstrate how Artificial Intelligence and Machine Learning can support modern recruitment workflows by reducing repetitive screening tasks and helping recruiters organize candidate information more efficiently.

---

## 👩‍💻 Developer

**Aswini R I**

B.E. Computer Science and Engineering | AI & Software Development Enthusiast

\<p align="center">   \<a href="[https://github.com/Aswini-ox](https://github.com/Aswini-ox)">     \<img src="[https://img.shields.io/badge/GitHub-Aswini--ox-black?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Aswini--ox-black?style=for-the-badge\&logo=github)" />   \</a>   \<a href="[https://github.com/Aswini-ox/resume-screening](https://github.com/Aswini-ox/resume-screening)">     \<img src="[https://img.shields.io/badge/Project-Repository-blue?style=for-the-badge&logo=github](https://img.shields.io/badge/Project-Repository-blue?style=for-the-badge\&logo=github)" />   \</a> \</p>

---

\<p align="center">   ⭐ If you find this project interesting, consider starring the repository!   \<br/>\<br/>   \<strong>Building Intelligent Solutions for a Smarter Future. 🚀\</strong> \</p>
