# Kubernetes manifests (example)

These are minimal, illustrative manifests to show how the two services map onto
Deployments/Services — they are **not** production-hardened (no resource limits,
autoscaling, network policies, TLS ingress, or persistent volume claims for Postgres).

To use them:

1. Build and push the backend/frontend images to a registry you control, and update
   the `image:` fields in `03-backend.yaml` and `04-frontend.yaml`.
2. `kubectl apply -f k8s/`
3. Expose `frontend` (LoadBalancer/Ingress) and point its build-time `VITE_API_URL`
   at wherever `backend` is externally reachable.

For local development, use `docker-compose.yml` at the project root instead — it's
simpler and doesn't require a cluster.
