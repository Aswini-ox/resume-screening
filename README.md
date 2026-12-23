# AI Resume Screening System

An enterprise-style NLP platform that extracts, classifies, and ranks resumes against
job descriptions using classic ML techniques — TF-IDF, cosine similarity, and a
compared trio of classifiers (Naive Bayes, SVM, Logistic Regression) — served through
a FastAPI backend and a React dashboard ("ScreenDesk").

```
Resume (PDF/DOCX) → text extraction → preprocessing (clean/tokenize/stem)
    → TF-IDF vectorization → category classification (NB / SVM / LogReg)
Job description → same preprocessing → TF-IDF → cosine similarity vs. every resume
    → ranked candidate list with matched keywords
```

## What's inside

```
resume-screening/
├── backend/                  FastAPI service + NLP pipeline
│   ├── app/
│   │   ├── main.py           App entrypoint, CORS, routers
│   │   ├── config.py         Env-based settings
│   │   ├── database.py       SQLAlchemy (SQLite by default, Postgres in Docker)
│   │   ├── models.py         Resume / Job / TrainingRun ORM tables
│   │   ├── schemas.py        Pydantic request/response models
│   │   ├── nlp/
│   │   │   ├── extraction.py      PDF/DOCX/TXT text extraction
│   │   │   ├── preprocessing.py   Clean → tokenize → stopwords → stem
│   │   │   ├── similarity.py      TF-IDF + cosine similarity ranking
│   │   │   ├── train.py           Train & compare NB / SVM / LogReg, log to MLflow
│   │   │   └── classify.py        Predict category for a new resume
│   │   ├── routers/          /api/resumes, /api/jobs, /api/train
│   │   └── utils/cache.py    Redis caching (degrades gracefully if unavailable)
│   ├── data/
│   │   ├── synthetic_resumes.csv       Labeled training data (6 categories, 330 rows)
│   │   └── sample_job_description.txt  Example JD for quick testing
│   ├── requirements.txt      pip dependencies
│   ├── environment.yml       Conda environment spec
│   └── Dockerfile
├── frontend/                  React + Vite + Tailwind dashboard ("ScreenDesk")
│   ├── src/
│   │   ├── pages/             Overview, Resumes, Jobs & Ranking, Classifier Training
│   │   ├── components/        Sidebar, MatchMeter, CandidateRow, ResumeCard, etc.
│   │   └── api/client.js      Axios API client
│   └── Dockerfile              Multi-stage build → nginx
├── k8s/                        Example Kubernetes manifests (illustrative)
└── docker-compose.yml          Postgres + Redis + MLflow + backend + frontend
```

**Tech stack:** Python, scikit-learn (TF-IDF, Naive Bayes, SVM, Logistic Regression),
pdfplumber, python-docx, NLTK (stemming), FastAPI, MLflow, SQLAlchemy (PostgreSQL or
SQLite), Redis, React, Vite, Tailwind CSS, Docker, Kubernetes.

---

## Option A — Run with Docker (recommended, full stack)

Brings up Postgres, Redis, an MLflow tracking server, the FastAPI backend, and the
React frontend together.

**Requirements:** Docker and Docker Compose.

```bash
git clone <this-repo-url>
cd resume-screening

docker compose up --build
```

Once containers are healthy:

| Service    | URL                              |
|------------|-----------------------------------|
| Frontend   | http://localhost:3000             |
| Backend API| http://localhost:8000/docs (Swagger UI) |
| MLflow UI  | http://localhost:5000             |
| Postgres   | localhost:5432 (user/pass: `screenapp`/`screenapp`) |
| Redis      | localhost:6379                    |

Open **http://localhost:3000**, go to **Classifier Training** and click **Run training
pipeline** (uses the bundled synthetic dataset — no upload required), then go to
**Resumes** to upload a few PDF/DOCX resumes and **Jobs & Ranking** to post a job
description and see them ranked.

Stop everything with `docker compose down` (add `-v` to also delete the Postgres/MLflow volumes).

---

## Option B — Run without Docker, using Anaconda

Runs the backend against a local SQLite file (zero config) and the frontend via the
Vite dev server. Postgres/Redis/MLflow server are optional in this mode — the app
falls back gracefully if they're not running.

### 1. Backend

```bash
cd resume-screening/backend

# Create and activate the conda environment
conda env create -f environment.yml
conda activate resume-screening

# (Optional) copy env config — defaults already work with no changes
cp .env.example .env

# Run the API
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API is now live at **http://localhost:8000** (interactive docs at `/docs`).
It creates `backend/data/app.db` (SQLite) automatically on first run — no database
setup needed. Redis and MLflow are used opportunistically:

- **Without Redis running**, ranking responses simply skip the cache — no errors.
- **Without an MLflow server**, `MLFLOW_TRACKING_URI=file:./mlruns` (the default) logs
  runs to a local `backend/mlruns/` folder instead — view them anytime with:
  ```bash
  mlflow ui --backend-store-uri ./mlruns
  ```

*(Optional, if you want Postgres/Redis/MLflow server locally instead of the defaults:
install them separately, or run just those containers with
`docker compose up postgres redis mlflow`, and adjust `backend/.env` accordingly.)*

### 2. Frontend

Open a second terminal:

```bash
cd resume-screening/frontend

# Requires Node.js 18+ (not part of the conda env — install via nvm, your OS
# package manager, or `conda install -c conda-forge nodejs=20`)
npm install

cp .env.example .env   # VITE_API_URL=http://localhost:8000 (already the default)

npm run dev
```

Open **http://localhost:5173**.

---

## Using the app

1. **Classifier Training** — click **Run training pipeline** once to train Naive
   Bayes, SVM, and Logistic Regression on the bundled labeled dataset (six categories:
   Data Scientist, Software Engineer, Product Manager, Sales Executive, HR Specialist,
   Marketing Manager) and keep the best performer for auto-tagging.
2. **Resumes** — upload PDF/DOCX/TXT resumes. Each one is text-extracted, a candidate
   name is guessed from the first lines, and (once trained) auto-tagged with a
   predicted category + confidence.
3. **Jobs & Ranking** — paste a job description (try `backend/data/sample_job_description.txt`),
   and every uploaded resume is scored by TF-IDF cosine similarity against it, ranked
   highest match first, with the overlapping keywords shown per candidate.

## API reference

| Method | Endpoint                | Description |
|--------|--------------------------|-------------|
| GET    | `/api/health`            | Health check |
| POST   | `/api/resumes/upload`    | Upload a resume (multipart: `.pdf`, `.docx`, or `.txt`) |
| GET    | `/api/resumes`           | List all uploaded resumes |
| GET    | `/api/resumes/{id}`      | Get one resume's detail |
| DELETE | `/api/resumes/{id}`      | Remove a resume |
| POST   | `/api/jobs`              | Create a job: `{"title": "...", "description": "..."}` |
| GET    | `/api/jobs`              | List all jobs |
| GET    | `/api/jobs/{id}/rank`    | Ranked candidates for a job (cached) |
| POST   | `/api/train`             | Train/compare classifiers: `{"test_size": 0.2}` |
| GET    | `/api/train/history`     | List past training runs |

Full interactive documentation is always available at `/docs` while the backend is running.

## Notes & simplifications

- **The bundled training data is synthetic** (keyword templates per category), so
  classifier accuracy will look unrealistically high (often 100%). It exists so the
  pipeline is runnable out of the box — swap in a real labeled resume dataset (e.g.
  from Kaggle) for meaningful benchmark numbers.
- **Lemmatization is approximated with Porter stemming** (`nltk.stem.PorterStemmer`),
  which needs no external corpus download — unlike full WordNet lemmatization, which
  requires fetching NLTK data at runtime. This keeps the app runnable fully offline.
- Training runs synchronously inside the request for simplicity (fast on the bundled
  dataset). For a large production dataset, move `run_training()` into a background
  task or a queue (Celery/RQ).
- Candidate name detection is a simple heuristic (first "Title Case, two-to-four-word"
  line in the resume) — good enough for a demo, not a substitute for a trained NER model.
- Resume files are text-extracted on upload; the original binary isn't persisted. Add
  object storage (S3/GCS) if you need to keep the source files.
- The Kubernetes manifests in `k8s/` are minimal examples (no autoscaling, TLS, or
  persistent volume claims for Postgres) — see `k8s/README.md`.
