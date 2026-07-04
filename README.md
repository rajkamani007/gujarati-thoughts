# Fullstack App — Frontend (React + Vite)

React.js frontend with Vite, React Router DOM, Axios, and plain CSS.

## Requirements

- Node.js 18+
- npm 9+

## Installation

```bash
cd frontend
npm install
cp .env.example .env
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Laravel API base URL | `http://localhost:8000/api` |

Example `.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Axios Configuration

Axios is preconfigured in `src/api/axios.js` with the API base URL from environment variables:

```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

export default api
```

Usage:

```javascript
import api from './api/axios'
// await api.get('/endpoint')
```

## Development

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to your static hosting provider. Set `VITE_API_BASE_URL` to your production API URL before building.

## Folder Structure

```
frontend/
├── public/
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── layouts/
│   │   └── AppLayout.jsx
│   ├── routes/
│   │   └── index.jsx
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Git Repository Setup

Create a new repository on GitHub, then:

```bash
cd frontend
git init
git add .
git commit -m "Initial frontend setup"
git branch -M main
git remote add origin https://github.com/USERNAME/frontend-repo.git
git push -u origin main
```

Replace `USERNAME` and `frontend-repo` with your GitHub username and repository name.
