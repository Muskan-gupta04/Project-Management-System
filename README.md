# Project Management System

A full-stack web application for managing projects, tasks, and team collaboration. Built with **Spring Boot** backend and **JavaScript** frontend.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **User Authentication & Authorization** - Secure login with JWT tokens
- **Project Management** - Create, update, and manage projects
- **Task Management** - Assign and track tasks with status updates
- **Team Collaboration** - Work with team members on shared projects
- **Email Notifications** - Automated email notifications for project updates
- **Responsive UI** - Modern, user-friendly interface

## 🛠 Tech Stack

### Backend
- **Framework**: Spring Boot 3.5.4
- **Language**: Java 17
- **Security**: Spring Security with JWT (JSON Web Tokens)
- **Database**: MySQL
- **ORM**: JPA (Java Persistence API)
- **Build Tool**: Maven
- **Additional Libraries**:
  - Lombok (annotation processing)
  - Spring Mail (email notifications)
  - Spring WebFlux (reactive programming)
  - JJWT 0.11.5 (JWT implementation)

### Frontend
- **Framework**: JavaScript
- **Build/Package Manager**: npm or yarn

### Development Tools
- Maven Wrapper (mvnw) for consistent builds
- Spring Boot DevTools for development

## 📁 Project Structure

```
Project-Management-System/
├── pom.xml                              # Maven configuration
├── mvnw / mvnw.cmd                      # Maven wrapper scripts
├── src/                                 # Backend source code
│   ├── main/
│   │   ├── java/                        # Java source files
│   │   └── resources/                   # Configuration files
│   └── test/                            # Test files
├── project_management_system-frontend/  # Frontend application
└── README.md                            # This file
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Java 17** or higher
- **Maven 3.6+** (or use the included Maven wrapper)
- **MySQL 8.0+**
- **Node.js** and **npm** (for frontend development)
- **Git**

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Muskan-gupta04/Project-Management-System.git
cd Project-Management-System
```

### 2. Backend Setup

```bash
# Using Maven Wrapper (recommended)
./mvnw clean install

# Or using installed Maven
mvn clean install
```

### 3. Frontend Setup

```bash
cd project_management_system-frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

Update `src/main/resources/application.properties` or `application.yml` with your settings:

```properties
# Server Configuration
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/project_management_system
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# JWT Configuration
jwt.secret=your_secret_key_here
jwt.expiration=86400000

# Email Configuration
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_email@gmail.com
spring.mail.password=your_app_password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

### Frontend Configuration

Update the API base URL in your frontend configuration (usually in a `.env` file):

```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

## 🏃 Running the Application

### Start the Backend

Using Maven Wrapper:
```bash
./mvnw spring-boot:run
```

Or using Maven:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Start the Frontend

```bash
cd project_management_system-frontend
npm start
```

The frontend will typically start on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user (returns JWT token) |
| POST | `/api/auth/logout` | Logout user |

### Project Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/{id}` | Get project by ID |
| POST | `/api/projects` | Create new project |
| PUT | `/api/projects/{id}` | Update project |
| DELETE | `/api/projects/{id}` | Delete project |

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |

## 🔐 Security

- **JWT Authentication**: Secure token-based authentication
- **Spring Security**: Role-based access control
- **Password Encryption**: Passwords are encrypted and never stored in plain text
- **CORS Configuration**: Configured for frontend-backend communication

## 📧 Email Notifications

The application uses Spring Mail to send automated notifications:
- Project invitations
- Task assignments
- Status updates
- Deadline reminders

## 🧪 Testing

Run tests using Maven:

```bash
./mvnw test
```

## 📝 Environment Variables

Create a `.env` file in the project root for sensitive configuration:

```
DB_URL=jdbc:mysql://localhost:3306/project_management_system
DB_USERNAME=root
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Verify database credentials in `application.properties`
- Create database: `CREATE DATABASE project_management_system;`

### Port Already in Use
- Backend: Change `server.port` in application.properties
- Frontend: Specify a different port: `PORT=3001 npm start`

### JWT Errors
- Regenerate JWT secret key
- Clear browser localStorage and login again

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License - see the LICENSE file for details.

## 👤 Author

**Muskan Gupta**
- GitHub: [@Muskan-gupta04](https://github.com/Muskan-gupta04)

## 📧 Support

For support, email your inquiries or open an issue in the GitHub repository.

## 🙏 Acknowledgments

- Spring Boot documentation and community
- MySQL documentation
- JWT authentication best practices
- All contributors and users

---

**Last Updated**: April 2026

For more information, visit the [GitHub repository](https://github.com/Muskan-gupta04/Project-Management-System).
