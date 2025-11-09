# LinkedIn Clone — MERN

## Features
- User signup/login (JWT)
- Create posts (text + optional image)
- View global feed (latest first)
- Like posts, delete your posts, edit posts (basic)
- Simple profile page

## Tech
- Frontend: React (Create React App), Axios
- Backend: Node.js, Express
- Database: MongoDB (Atlas or local)
- Authentication: JWT

## Run locally
### Backend
cd backend
npm install
copy .env.example to .env and fill
npm run dev

### Frontend
cd frontend
npm install
# optionally set REACT_APP_API_URL in .env
npm start

## Deploy
- Backend: Render / Railway / Heroku (set env vars)
- Frontend: Vercel / Netlify (set REACT_APP_API_URL to backend URL)

