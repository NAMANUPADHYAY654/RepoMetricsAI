# RepoMetrics AI

An innovative open-source health and maintainability analyzer. Built with Python (FastAPI), Machine Learning heuristics, and React (Vite).

Created by [@NAMANUPADHYAY654](https://github.com/NAMANUPADHYAY654) as a daily data science and full-stack development project.

## About The Project

RepoMetrics AI is designed to help developers and recruiters evaluate the health of any public GitHub repository instantly. By aggregating data through the GitHub API and running it through a heuristic scoring model, it provides a comprehensive 0-100 "Health Score" alongside actionable insights regarding repository activity, community engagement, and issue management.

### Key Features
- **GitHub API Integration**: Fetches real-time repository metrics (commits, forks, stars, issues).
- **ML Health Score Algorithm**: Evaluates maintainability using a specialized weighted model.
- **Premium Dashboard**: A futuristic, glowing UI built with React, featuring animated data visualizations.

## Live Deployment

- **Live Demo (Frontend)**: [https://frontend-phi-tawny-45.vercel.app](https://frontend-phi-tawny-45.vercel.app)
- **Live API (Backend)**: [https://backend-three-rust-24.vercel.app/api/analyze](https://backend-three-rust-24.vercel.app)

## Getting Started

### Backend (Local)
1. `cd backend`
2. `pip install -r requirements.txt`
3. `uvicorn main:app --reload`

### Frontend (Local)
1. `cd frontend`
2. `npm install`
3. `npm run dev`
