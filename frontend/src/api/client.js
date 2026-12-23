import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const client = axios.create({
  baseURL: API_URL,
  timeout: 30000,
});

export const api = {
  health: () => client.get("/api/health"),

  uploadResume: (file) => {
    const form = new FormData();
    form.append("file", file);
    return client.post("/api/resumes/upload", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  listResumes: () => client.get("/api/resumes"),
  getResume: (id) => client.get(`/api/resumes/${id}`),
  deleteResume: (id) => client.delete(`/api/resumes/${id}`),

  createJob: (payload) => client.post("/api/jobs", payload),
  listJobs: () => client.get("/api/jobs"),
  getJob: (id) => client.get(`/api/jobs/${id}`),
  rankCandidates: (id) => client.get(`/api/jobs/${id}/rank`),

  train: (payload) => client.post("/api/train", payload),
  trainHistory: () => client.get("/api/train/history"),
};

export default client;
