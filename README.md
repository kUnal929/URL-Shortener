# URL Shortener

A full-stack URL shortener application built with React (frontend) and Express.js (backend) with PostgreSQL database.

## 📋 Features

- 🔐 User authentication (Login/Signup)
- 🔗 Create shortened URLs
- 📊 View all your shortened URLs
- 🗑️ Delete URLs
- 🎨 Clean and responsive UI with Tailwind CSS
- 🔒 JWT-based authentication
- 💾 PostgreSQL database with Drizzle ORM

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- Fetch API

### Backend
- Node.js
- Express.js
- PostgreSQL
- Drizzle ORM
- JWT Authentication
- bcrypt for password hashing
- nanoid for generating short URLs

## 📁 Project Structure

```
Url Shortner/
├── backend/              # Backend server
│   ├── controller/       # Route controllers
│   ├── db/              # Database configuration
│   ├── drizzle/         # Database migrations
│   ├── middleware/      # Auth middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── validation/      # Request validation
│   └── index.js         # Server entry point
├── frontend/            # Frontend application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── utils/       # API utilities
│   │   └── App.jsx      # Main app component
│   └── index.html
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kUnal929/URL-Shortener.git
   cd "Url Shortner - Copy"
   ```

2. **Backend Setup**

   Navigate to backend folder:
   ```bash
   cd backend
   ```

   Install dependencies:
   ```bash
   npm install
   ```

   Create a `.env` file in the `backend` folder:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/url_shortener
   JWT_SECRET=your_super_secret_jwt_key_here_change_this(set anything you want)
   ```

   **Replace with your actual PostgreSQL credentials:**
   - `username` - Your PostgreSQL username
   - `password` - Your PostgreSQL password
   - `url_shortener` - Your database name
   - `JWT_SECRET` - Generate a random secret key (long and secure)

   Run database migrations:
   ```bash
   npx drizzle-kit push
   ```

   Start the backend server:
   ```bash
   npm start
   ```

   The backend will run on `http://localhost:3000`

3. **Frontend Setup**

   Open a new terminal and navigate to frontend folder:
   ```bash
   cd frontend
   ```

   Install dependencies:
   ```bash
   npm install
   ```

   Start the frontend development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## 📝 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend` folder with the following variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/dbname` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_random_secret_key_min_32_chars` |

### Frontend

No environment variables needed. The API base URL is configured in `src/utils/api.js`.

If you need to change the backend URL, edit:
```javascript
// frontend/src/utils/api.js
const API_BASE = 'http://localhost:3000'
```

## 🗄️ Database Setup

1. **Install PostgreSQL** if you haven't already

2. **Create a database:**
   ```sql
   CREATE DATABASE url_shortener;
   ```

3. **Update your `.env` file** with the correct `DATABASE_URL`

4. **Run migrations:**
   ```bash
   cd backend
   npx drizzle-kit push
   ```

This will create the necessary tables (`users` and `urls`) in your database.

## 🔑 API Endpoints

### Authentication
- `POST /api/users/signup` - Register new user
- `POST /api/users/login` - Login user

### URLs (Protected - requires JWT token)
- `GET /api/url/user/` - Get all user's URLs
- `POST /api/url/create` - Create shortened URL
- `DELETE /api/url/delete/:id` - Delete a URL

## 🎯 Usage

1. **Start both servers** (backend and frontend)
2. **Open browser** and go to `http://localhost:5173`
3. **Sign up** for a new account or **login**
4. **Create shortened URLs** by entering a long URL
5. **View all your URLs** in the list
6. **Delete URLs** as needed

