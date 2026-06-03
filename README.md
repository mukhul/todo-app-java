# To-Do App (Java + Spring Boot)

## Overview

A simple and responsive To-Do List application built using **Spring Boot**, **SQLite**, **HTML**, **CSS**, and **JavaScript**.

The application allows users to:

* Add new tasks
* View all tasks
* Mark tasks as completed/incomplete
* Delete tasks
* Store data persistently using SQLite

---

## Tech Stack

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* SQLite

### Frontend

* HTML
* CSS
* JavaScript (Vanilla JS)

### Build Tool

* Maven

---

## Project Structure

```text
todo-app-java-main/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/todo/
│   │   │       └── TodoApplication.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── style.css
│   │           └── script.js
│   │
│   └── test/
│
├── todo.db
├── pom.xml
└── README.md
```

---

## Features

### Add Tasks

Users can enter a task and add it to the list.

### View Tasks

All saved tasks are displayed automatically when the application loads.

### Mark Complete

Clicking a task toggles its completion status.

### Delete Tasks

Tasks can be removed permanently using the delete button.

### Persistent Storage

Tasks are stored in an SQLite database and remain available after restarting the application.

---

## Database Configuration

The application uses SQLite as its database.

Configuration:

```properties
spring.datasource.url=jdbc:sqlite:todo.db
spring.datasource.driver-class-name=org.sqlite.JDBC

spring.jpa.database-platform=org.hibernate.community.dialect.SQLiteDialect
spring.jpa.hibernate.ddl-auto=update
```

---

## API Endpoints

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| GET    | /api/todos      | Retrieve all tasks |
| POST   | /api/todos      | Create a new task  |
| PUT    | /api/todos/{id} | Update a task      |
| DELETE | /api/todos/{id} | Delete a task      |

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/todo-app-java.git
cd todo-app-java
```

### 2. Build the Project

```bash
mvn clean install
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

Or run the main class:

```java
TodoApplication.java
```

### 4. Open in Browser

```text
http://localhost:8080
```

---

## How It Works

1. The frontend sends requests using the Fetch API.
2. Spring Boot handles REST API requests.
3. Spring Data JPA communicates with SQLite.
4. Tasks are stored in the local database.
5. Updated data is returned to the frontend and displayed dynamically.

---

## Future Improvements

* User authentication
* Task categories
* Due dates and reminders
* Search and filtering
* Dark mode
* Priority levels
* Drag-and-drop task management

---

## Author

Developed as a full-stack Java project using Spring Boot and SQLite to demonstrate CRUD operations, REST APIs, database integration, and frontend-backend communication.
