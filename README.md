# devlab-docker-api-frontend

Sample for the Dev Lab tutorial: Docker → API → Frontend.

- `api/` Node + Express API in a Docker container (reads DB settings from environment variables)
- `frontend/` static page served by Nginx in a Docker container (reads `API_URL`)
- `docker-compose.yml` runs MySQL + API + frontend locally

Sample data only. Code safe, build smart.
