# Many2one 🚀

### One Link. Multiple Possibilities.

**Many2one** is a modern, responsive, and customizable link-sharing platform that allows users to bring all their important links together in one place.

Instead of sharing multiple URLs individually, users can create a personalized profile page and share a single link with their audience.

Inspired by the concept of Linktree, Many2one aims to provide a simple, elegant, and user-friendly experience for creators, professionals, businesses, and individuals.

---

## ✨ Features

- 🔗 **One Link, Multiple Links** – Share all your important links through one URL.
- 👤 **Personalized Profile** – Create your own profile and showcase your online presence.
- 🎨 **Modern UI** – Clean, minimal, and responsive user interface.
- 📱 **Responsive Design** – Works across mobile, tablet, and desktop devices.
- 🔒 **Secure Backend** – Backend architecture powered by Spring Boot.
- ⚡ **Scalable Architecture** – Designed with scalability and future enhancements in mind.
- 🗂️ **Link Management** – Organize and manage multiple links from one place.

---

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript
- Tailwind CSS
- Lucide React
- Vite

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs

### Database

- PostgreSQL

### Future Technologies

- Redis – Caching and performance optimization.
- Authentication and Authorization enhancements.
- Cloud deployment and CI/CD.

---

## 🏗️ Project Architecture

``` text
Many2one/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
└── README.md
```

*Note: The structure above represents the intended project organization and may evolve during development.*

---

## ⚙️ Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

Make sure you have installed:

- Java 22+
- Maven 3.9+
- Node.js
- npm
- PostgreSQL

### 1\. Clone the Repository

``` bash
git clone https://github.com/AnujBhiwagade/many2one.git
```

``` bash
cd many2one
```

### 2\. Frontend Setup

``` bash
cd frontend
npm install
npm run dev
```

### 3\. Backend Setup

Open the backend directory:

``` bash
cd backend
```

Run the Spring Boot application:

``` bash
mvn spring-boot:run
```

### 4\. Database Configuration

Create a PostgreSQL database:

``` sql
CREATE DATABASE many2one_db;
```

Configure your database connection in `application.properties`:

``` properties
spring.datasource.url=jdbc:postgresql://localhost:5432/many2one_db
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

**Important:** Never commit your actual database password or other sensitive credentials to GitHub.

---

## 🎯 Project Goals

The main objective of Many2one is to build a platform where anyone can:

1. Create a personalized profile.
2. Add multiple social media and website links.
3. Manage all links from one dashboard.
4. Share one unique profile URL.
5. Showcase their digital identity through a single page.

---

## 🚀 Future Enhancements

- [ ] User registration and login.
- [ ] JWT-based authentication.
- [ ] Personalized profile URLs.
- [ ] Add, edit, delete and reorder links.
- [ ] Custom themes and profile customization.
- [ ] QR code generation.
- [ ] Link analytics and click tracking.
- [ ] Social media integrations.
- [ ] Redis caching.
- [ ] Cloud deployment.
- [ ] Admin dashboard.

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are welcome!

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 👨‍💻 Developer

**Anuj Bhiwagade**

- GitHub: [@AnujBhiwagade](<https://github.com/AnujBhiwagade>)

---

## 📄 License

This project is currently under development. License details will be added soon.

---

<p align="center">
  <b>Many2one – One Link. Multiple Possibilities. 🚀</b>
</p>
