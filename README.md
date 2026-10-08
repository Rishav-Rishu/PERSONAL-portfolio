# DEV — Full-Stack Personal Portfolio

A modern full-stack personal portfolio built for the Personal Portfolio Website assignment.

## Stack
- Frontend: React + Vite + CSS
- Backend: Node.js + Express.js
- Database: MongoDB / MongoDB Atlas
- Deployment: Vercel (frontend) + Render/Railway (backend)

## Included
- Responsive hero, about, skills, projects and contact sections
- Project data loaded from the Express API with a frontend fallback
- Contact form connected to the backend
- MongoDB models for projects and contact messages
- Health-check API
- Ready-to-deploy structure

## 1. Run backend
```bash
cd server
npm install
copy .env.example .env   # Windows
# cp .env.example .env   # macOS/Linux
npm run dev
```

Set `MONGODB_URI` in `.env`. The API runs on `http://localhost:5000`.

## 2. Run frontend
```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

If the backend is not running, the portfolio still displays the built-in project data; only contact submission requires the backend.

## 3. Deployment
### Backend
Deploy `/server` to Render/Railway. Add:
- `MONGODB_URI`
- `PORT=5000`
- `CLIENT_URL=<your deployed frontend URL>`

### Frontend
Deploy `/client` to Vercel/Netlify. Add:
- `VITE_API_URL=<your deployed backend URL>`

Build command: `npm run build`
Output directory: `dist`

## Personal information used
- Name: DEV
- Role: BCA Student | Aspiring Full Stack AI Engineer
- University: Galgotias University
- Focus: Full-stack development, DSA and AI/ML
- Primary technologies: C++, Python, JavaScript, React, Node.js, Express.js, MongoDB

Replace the placeholder contact links in `client/src/data.js` with your real email, GitHub and LinkedIn before submission.
