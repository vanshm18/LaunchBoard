# LaunchBoard

**A simple lead and customer management platform for small businesses.**

LaunchBoard is a SaaS-based web application designed to help small businesses organize their leads, manage customer information, and track business activities through a centralized dashboard.

## Features

- **User Authentication** – User registration and login with JWT-based authentication.
- **Dashboard** – Overview of business activities, statistics, and recent updates.
- **Lead Management** – Add and organize leads with relevant contact information.
- **Customer Management** – Maintain customer information in one place.
- **Activity Tracking** – View recent activities through the dashboard.
- **Responsive UI** – Clean interface built to work across different screen sizes.

## Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- React Router
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Project Structure

```text
LaunchBoard/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── package.json
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd LaunchBoard
```

### 2. Set up the frontend

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:8080
```

Start the frontend:

```bash
npm run dev
```

### 3. Set up the backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory and configure your environment variables:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Start the backend using:

```bash
npm start
```

Make sure your environment variable names match those used in your backend code.

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

## Purpose

LaunchBoard is a personal/academic development project built to practice full-stack web development, REST API integration, database management, and authentication using the MERN stack.

---

**LaunchBoard – Grow Faster. Sell Smarter.**
