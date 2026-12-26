# 🚀 MERN + Three.js Portfolio

Full-stack portfolio: **React + Three.js** frontend (Vercel) + **Node/Express/MongoDB Atlas** backend (Render).

---

## 📁 Project Structure

```
portfolio/
├── backend/          ← Express API (deploy → Render)
│   ├── models/
│   │   ├── Contact.js
│   │   └── Project.js
│   ├── routes/
│   │   ├── contact.js
│   │   └── projects.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/         ← React + Three.js (deploy → Vercel)
    ├── src/
    │   ├── components/
    │   │   ├── 3d/HeroCanvas.jsx
    │   │   ├── sections/
    │   │   └── ui/
    │   ├── pages/Home.jsx
    │   ├── utils/api.js
    │   └── App.jsx
    ├── vite.config.js
    ├── vercel.json
    └── package.json
```

---

## ⚡ Local Development (PowerShell / VS Code)

### 1 — Clone & open

```powershell
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
code .
```

### 2 — Backend setup

```powershell
cd backend
Copy-Item .env.example .env      # then fill in your values
npm install
npm run dev                       # runs on http://localhost:5000
```

### 3 — Frontend setup (new terminal)

```powershell
cd frontend
Copy-Item .env.example .env      # leave VITE_API_URL empty for local
npm install
npm run dev                       # runs on http://localhost:5173
```

### 4 — Seed demo projects (once)

```powershell
# With backend running:
Invoke-RestMethod http://localhost:5000/api/projects/seed
```

> **Remove the `/seed` route before deploying to production.**

---

## 🌿 MongoDB Atlas Setup

1. Create a free cluster at https://cloud.mongodb.com
2. **Database Access** → Add a user with read/write permissions
3. **Network Access** → Add `0.0.0.0/0` (allow all IPs) for Render compatibility
4. **Connect** → Drivers → copy the connection string
5. Paste into `backend/.env` as `MONGODB_URI`

---

## 🚢 Deploy Backend → Render

1. Push `backend/` folder (or the whole repo) to GitHub
2. Go to https://render.com → **New Web Service**
3. Connect your repo
4. Settings:
   - **Root directory**: `backend`
   - **Build command**: `npm install`
   - **Start command**: `npm start`
   - **Node version**: 18
5. Add environment variables:
   ```
   MONGODB_URI   = mongodb+srv://...
   FRONTEND_URL  = https://your-portfolio.vercel.app
   PORT          = 5000
   ```
6. Deploy → copy the Render URL (e.g. `https://portfolio-api.onrender.com`)

---

## 🌐 Deploy Frontend → Vercel

1. Go to https://vercel.com → **New Project**
2. Import your repo
3. Settings:
   - **Root directory**: `frontend`
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
4. Add environment variable:
   ```
   VITE_API_URL = https://portfolio-api.onrender.com
   ```
5. Deploy → your live URL is ready!

---

## 🔄 Update CORS after deploy

Back in Render, update `FRONTEND_URL` to your Vercel URL and redeploy.

---

## 🛠 Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Vite, Three.js, @react-three/fiber, Framer Motion |
| 3D        | Three.js, @react-three/drei, GLSL       |
| Backend   | Node.js 18, Express 4, Helmet, express-rate-limit |
| Database  | MongoDB Atlas, Mongoose                 |
| Hosting   | Vercel (frontend), Render (backend)     |

---

## 📡 API Endpoints

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| GET    | `/api/health`         | Health check             |
| GET    | `/api/projects`       | All projects             |
| POST   | `/api/projects`       | Create project           |
| GET    | `/api/projects/seed`  | Seed demo data (dev only)|
| POST   | `/api/contact`        | Submit contact form      |
| GET    | `/api/contact`        | List messages (admin)    |

---

## 🎨 Customise

- **Your name**: `frontend/src/components/sections/HeroSection.jsx` line with `"Your Name"`
- **Social links**: same file, `SOCIALS` array
- **Projects**: POST to `/api/projects` or edit the seed data
- **Colors**: `frontend/src/index.css` `:root` block
- **3D scene**: `frontend/src/components/3d/HeroCanvas.jsx`
