# Personal API - HNG STAGE 1 TASK

## 📌 Project Overview

This is a simple API built with Node.js and Express, deployed on an Ubuntu VPS using Nginx as a reverse proxy and PM2 for process management.

This project demonstrates the fundamentals of:

* Running backend services
* Reverse proxy configuration
* Process management
* Secure deployment practices
---

## 🛠️ Tech Stack

* Express.js
* Nginx (Reverse Proxy)
* PM2 (Process Manager)
* Ubuntu VPS
---

## ⚙️ How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/personal-api.git

cd personal-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
node index.js
```

### 4. Test locally

```bash
curl http://localhost:3000/
```

---

## 🌐 API Endpoints

All endpoints:

* Return `Content-Type: application/json`
* Return HTTP status `200`
* Respond within `500ms`

---

### 🔹 GET `/`

**Response:**

```json
{
  "message": "API is running"
}
```

---

### 🔹 GET `/health`

**Response:**

```json
{
  "message": "healthy"
}
```

---

### 🔹 GET `/me`

**Response:**

```json
{
  "name": "Amarachi Nwabueze",
  "email": "nwabueze2amarachi@gmail.com",
  "github": "https://github.com/Amyy16"
}
```

---

## 🚀 Deployment Architecture

The application is deployed on a VPS using the following structure:

```
Client → Nginx (Port 80) → Express App (127.0.0.1:3000)
```

### Key Points:

* The Express app runs on **localhost (127.0.0.1:3000)**
* Port **3000 is NOT publicly accessible**
* Nginx listens on **port 80** and forwards requests to the app
* PM2 ensures the app stays running continuously

---

## 🌍 Live Deployment

**Base URL:**

```
https://amieehng.duckdns.org/

```

---

## 👤 Author

### Amarachi Nwabueze

### 📧 nwabueze2amarachi@gmail.com

### 🔗 https://github.com/Amyy16

---
