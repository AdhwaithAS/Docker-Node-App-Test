# 🐳 Docker Node App Test

This repository is a **µLearn DevOps Task Submission**, demonstrating how to containerize a simple **Express.js API** and push it to **Docker Hub**.

---

## 🚀 Project Overview

This project contains a minimal **Node.js + Express** application exposing a single route — `/` — that returns a simple JSON response.  
The app is fully containerized using Docker and published to Docker Hub.

---


## 🧩 Project Structure

```

Docker-Node-App-Test/
├── Dockerfile
├── package.json
├── package-lock.json
└── index.js

````

- **`index.js`** → Express app entry point  
- **`Dockerfile`** → Defines container setup and run command  
- **`package.json`** → Dependencies and scripts  

---

## 🛠️ Run Locally

Clone the repo:
```bash
git clone https://github.com/AdhwaithAS/Docker-Node-App-Test.git
cd Docker-Node-App-Test
````

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm start
```

Access it at 👉 [http://localhost:3000](http://localhost:3000)

---

## 🐳 Build and Run with Docker

### 1. Build the image

```bash
docker build -t your-username/docker-node-test-app
```

### 2. Run the container

```bash
docker run -p 3001:3001 your-username/node-app-test
```

Now visit: [http://localhost:3000](http://localhost:3000)

---

## 📦 Docker Hub Image

You can directly pull the pre-built image from Docker Hub:

```bash
docker pull your-username/docker-node-test-app
```

🔗 **Docker Hub Link:**
[https://hub.docker.com/r/your-username/node-app-test](https://hub.docker.com/repository/docker/your-username/docker-node-test-app)


## 👨‍💻 Author

**Adhwaith A.S**
🌐 [GitHub](https://github.com/AdhwaithAS)
🐳 [Docker Hub](https://hub.docker.com/u/adhwaithas)

---
