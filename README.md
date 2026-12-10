# AuthSphere – Full-Stack Authentication System

A full-stack user authentication application developed as part of the **Cognifyz Technologies Full Stack Development Internship – Task 6**.

AuthSphere provides secure user registration, login, JWT-based authentication, and a protected dashboard using React, Node.js, Express.js, and MongoDB.

## 🚀 Features

- User registration with form validation
- Secure password hashing using bcrypt
- User login with credential verification
- JWT-based authentication
- Protected dashboard
- Fetch authenticated user profile
- Logout functionality
- Axios API integration
- Responsive user interface
- MongoDB database integration
- Backend error handling

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv

## 📁 Project Structure

```text
Cognifyz-Task-6/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .gitignore
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   └── services/
│   │       └── api.js
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

*Note: This shows the main files. Update it if your actual project contains additional folders or files.*

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/govaish08-png/Cognifyz-Task-6.git
cd Cognifyz-Task-6
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add your MongoDB connection string and JWT secret using the exact variable names expected by your backend code.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
PORT=5000
```

**Important:** Never upload your `.env` file or expose database credentials or JWT secrets on GitHub.

### 4. Start the backend

From the `backend` directory, run the development script configured in `package.json` (for example, `npm run dev`).

Backend URL:

```text
http://localhost:5000
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate user |
| GET | `/auth/me` | Get authenticated user profile |

The `/auth/me` endpoint requires a valid JWT Bearer token.

## 🔐 Authentication Flow

1. User registers with their details.
2. Password is hashed using bcrypt before storage.
3. User logs in with their credentials.
4. Backend verifies the credentials and returns a JWT.
5. Frontend stores the authentication token.
6. Axios attaches the token to protected API requests.
7. Backend verifies the token before returning user information.
8. User can log out to clear their local authentication data.

## 🧪 Testing

The following scenarios were tested:

- Successful user registration
- Duplicate email registration
- Successful login
- Incorrect password validation
- Accessing protected API without a token
- Fetching authenticated user profile
- Dashboard access after login
- Logout functionality
- Protected route behavior

## 👨‍💻 Developer

**Gourav Vaishnav**

- GitHub: [govaish08-png](https://github.com/govaish08-png)

## 📌 Internship Information

**Organization:** Cognifyz Technologies  
**Project:** Full Stack Development Internship  
**Task:** Task 6 – Authentication System  
**Project Name:** AuthSphere

---

*Developed as part of the Cognifyz Technologies Full Stack Development Internship.*