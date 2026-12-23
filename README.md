# 🚀 AI Resume Screening System

### Intelligent Recruitment | AI-Powered Resume Analysis | Smart Candidate Matching

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Python-3.11+-blue?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3.11+-blue?style=for-the-badge\&logo=python\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/Machine-Learning-orange?style=for-the-badge](https://img.shields.io/badge/Machine-Learning-orange?style=for-the-badge)" />
&#x20; \<img src="[https://img.shields.io/badge/NLP-Enabled-purple?style=for-the-badge](https://img.shields.io/badge/NLP-Enabled-purple?style=for-the-badge)" />
\</p>

\<p align="center">   \<strong>Transform Recruitment with Artificial Intelligence.\</strong>   \<br/>   An intelligent resume screening platform designed to simplify hiring, analyze candidate profiles, and support smarter recruitment decisions. \</p>

\<p align="center">   \<a href="[https://github.com/Aswini-ox/resume-screening](https://github.com/Aswini-ox/resume-screening)">     \<img src="[https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge\&logo=github)" />   \</a>   \<img src="[https://img.shields.io/badge/Domain-AI%20%26%20ML-blueviolet?style=for-the-badge](https://img.shields.io/badge/Domain-AI%20%26%20ML-blueviolet?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Status-Development-orange?style=for-the-badge](https://img.shields.io/badge/Status-Development-orange?style=for-the-badge)" /> \</p>

---

## 🌟 Overview

The **AI Resume Screening System** is an intelligent recruitment platform that combines Artificial Intelligence, Machine Learning, and Natural Language Processing (NLP) to simplify the resume evaluation process.

Traditional recruitment involves manually reviewing numerous resumes, identifying relevant skills, and comparing candidate qualifications against job requirements. This process can be time-consuming and challenging.

This project aims to streamline recruitment workflows through automated resume analysis, intelligent candidate matching, and an interactive analytics dashboard.

The platform provides a centralized environment where recruiters can manage job opportunities, analyze candidate profiles, and explore resume-matching insights.

## 🎯 Project Objectives

- Automate repetitive resume screening activities.
- Analyze candidate skills and qualifications.
- Improve job-to-candidate matching workflows.
- Organize recruitment information efficiently.
- Provide an interactive recruitment analytics dashboard.
- Demonstrate practical applications of AI and Machine Learning in recruitment.

---

## ✨ Key Features

### 🤖 1. AI-Powered Resume Screening

- Automated resume analysis.
- Resume information extraction and processing.
- Relevant skill and keyword identification.
- Structured candidate information.
- Intelligent candidate evaluation support.

### 🎯 2. Smart Candidate Matching

- Compare candidate profiles with job requirements.
- Analyze relevant skills and qualifications.
- Display candidate matching indicators.
- Identify relevant candidate profiles.
- Organize candidates according to job relevance.

### 📊 3. Interactive Analytics Dashboard

- Recruitment overview.
- Candidate statistics.
- Resume screening insights.
- KPI cards and visual indicators.
- Centralized candidate management.
- Interactive dashboard components.

### 💼 4. Job Management

- Manage job opportunities.
- View job requirements.
- Organize recruitment information.
- Connect candidate resumes with relevant job positions.
- Review candidate-job matching information.

### 🧠 5. Machine Learning Integration

- Natural Language Processing.
- Text preprocessing.
- Feature extraction.
- TF-IDF-based text representation.
- Machine learning-based analysis.
- Candidate matching and classification workflows.

### ⚙️ 6. Modern Application Architecture

- REST API-based communication.
- Modular React components.
- FastAPI backend services.
- Database integration.
- Redis caching configuration.
- Kubernetes deployment manifests.

---

## 🛠️ Technology Stack

| Category             | Technologies            |
| -------------------- | ----------------------- |
| Programming Language | Python, JavaScript      |
| Frontend             | React.js                |
| Styling              | Tailwind CSS            |
| Build Tool           | Vite                    |
| Backend              | FastAPI                 |
| Machine Learning     | Scikit-learn            |
| NLP                  | TF-IDF, Text Processing |
| Database             | PostgreSQL              |
| Caching              | Redis                   |
| API                  | REST API                |
| Containerization     | Docker                  |
| Orchestration        | Kubernetes              |
| Version Control      | Git, GitHub             |

---

## 🏗️ System Architecture

```text
                    AI RESUME SCREENING SYSTEM
                                |
                 +--------------+--------------+
                 |                             |
              FRONTEND                      BACKEND
                 |                             |
             React + Vite                   FastAPI
                 |                             |
          Interactive UI                 REST API Services
                 |                             |
          +------+-------+              +------+-------+
          |              |              |              |
       Overview        Jobs       Resume Processing  API
          |              |              |
          +--------------+--------------+
                         |
                  NLP PROCESSING
                         |
                  Text Preprocessing
                         |
                    TF-IDF
                         |
                Candidate Matching
                         |
                  Analysis Results
                         |
              +----------+----------+
              |                     |
          PostgreSQL              Redis
              |
         Candidate Data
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
│   │   │   └── client.js
│   │   │
│   │   ├── components/
│   │   │   ├── CandidateRow.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── KeywordChips.jsx
│   │   │   ├── KpiCard.jsx
│   │   │   ├── MatchMeter.jsx
│   │   │   ├── ResumeCard.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Jobs.jsx
│   │   │   ├── Overview.jsx
│   │   │   ├── Resumes.jsx
│   │   │   └── Train.jsx
│   │   │
│   │   ├── styles/
│   │   │   └── index.css
│   │   │
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── tailwind.config.js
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

### 1. Clone the Repository

```bash
git clone https://github.com/Aswini-ox/resume-screening.git
cd resume-screening
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend using the FastAPI application entry point configured in the project.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in your terminal.

### 4. API Documentation

When the FastAPI backend is running, access:

```text
http://localhost:8000/docs
```

*Configure environment variables, database services, and the backend entry point according to the actual project configuration.*

---

## 🧪 Testing and Validation

Recommended validation areas:

- Resume input validation.
- Candidate information processing.
- API request and response handling.
- Job and resume management.
- Candidate matching functionality.
- Database connectivity.
- Frontend and backend integration.

Run the test suite using the commands configured in the project.

---

## 🔐 Security and Reliability

- Environment-based configuration.
- API request validation.
- Secure database configuration.
- Structured backend architecture.
- Separation of frontend and backend services.
- Avoiding hardcoded credentials.
- Protecting sensitive candidate information.

Never commit private API keys, passwords, database credentials, or confidential candidate resumes.

---

## 🚀 Future Enhancements

- Advanced resume parsing using NLP.
- Deep learning-based candidate matching.
- AI-powered interview question generation.
- Automated candidate ranking.
- Explainable AI for recruitment decisions.
- Support for multiple resume formats.
- Cloud deployment and scalability.
- Advanced recruitment analytics.
- Bias monitoring and fairness evaluation.

---

## 🎓 Learning Outcomes

- Full-stack application development.
- REST API development.
- Python backend engineering.
- React frontend development.
- Machine Learning integration.
- Natural Language Processing.
- Database management.
- Containerization and orchestration.
- Modern software architecture.

---

## 👩‍💻 Developer

\<p align="center">   \<strong>Aswini R I\</strong>   \<br/>   B.E. Computer Science and Engineering   \<br/>   AI & Software Development Enthusiast \</p>

\<p align="center">   \<a href="[https://github.com/Aswini-ox](https://github.com/Aswini-ox)">     \<img src="[https://img.shields.io/badge/GitHub-Aswini--ox-black?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Aswini--ox-black?style=for-the-badge\&logo=github)" />   \</a>   \<a href="[https://github.com/Aswini-ox/resume-screening](https://github.com/Aswini-ox/resume-screening)">     \<img src="[https://img.shields.io/badge/Project-Repository-blue?style=for-the-badge&logo=github](https://img.shields.io/badge/Project-Repository-blue?style=for-the-badge\&logo=github)" />   \</a> \</p>

---

\<p align="center">   ⭐ If you find this project interesting, consider starring the repository!   \<br/>\<br/>   \<strong>Building Intelligent Solutions for a Smarter Future. 🚀\</strong> \</p>
