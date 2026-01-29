# 🏪 ShopOwner Management System – Angular Frontend

This project is the **Angular Frontend** for the ShopOwner Management System developed as part of the **C2TC Sprint 2 Project**.

The application provides a user interface to manage Shop Owner details and communicates with the **Spring Boot REST APIs** running on the backend.

---

## 🚀 Tech Stack

- Angular
- TypeScript
- HTML5 / CSS3
- Bootstrap
- REST API Integration
- Angular CLI

---

## 📁 Project Structure

src/app
┣ components
┃ ┣ add-owner
┃ ┣ update-owner
┃ ┗ view-owners
┣ models
┃ ┗ shop-owner.model.ts
┣ services
┃ ┗ owner.service.ts
┣ app-routing.module.ts
┗ app.module.ts


---

## 🎯 Features

- Add Shop Owner
- View All Shop Owners
- Update Shop Owner Details
- Delete Shop Owner
- Connects to Spring Boot Backend APIs
- Component-based architecture

---

## 🔗 Backend Requirement

This frontend connects to the Spring Boot backend running at:

http://localhost:8080


⚠️ Make sure the backend server is running before starting the Angular app.

---

## 🛠️ Tools Used

- VS Code
- Angular CLI
- Postman (API Testing)
- Git & GitHub

---

## ▶️ How to Run the Project

### 1️⃣ Install Node.js
Download and install from: https://nodejs.org

### 2️⃣ Install Angular CLI

```bash
npm install -g @angular/cli
3️⃣ Open project folder
cd ShopOwner Frontend
4️⃣ Install dependencies
npm install
5️⃣ Run the project
ng serve
6️⃣ Open in browser
http://localhost:4200
🧠 Concepts Covered
Angular Components

Services & Dependency Injection

HTTP Client for REST API calls

Routing

Two-way Data Binding

MVC Architecture

🧪 API Testing
APIs were tested using Postman before integrating with Angular frontend.

Example API used:

GET http://localhost:8080/owners
POST http://localhost:8080/owners
PUT http://localhost:8080/owners/{id}
DELETE http://localhost:8080/owners/{id}
🚧 Future Enhancements
Authentication & Login

Form Validation

UI Enhancements

Deployment to Cloud

👨‍💻 Developed By
Dev Pradeesh
B.Tech Artificial Intelligence and Data Science

📜 Project Purpose
This project demonstrates the integration of an Angular Frontend with a Spring Boot Backend using RESTful services as part of C2TC training.


Commit it ✅  
Your repo will look **industry-level clean**.
::contentReference[oaicite:0]{index=0}
