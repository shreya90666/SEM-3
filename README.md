# Full Stack Development Lab - Semester 3

This repository contains my Full Stack Development lab experiments performed during the third semester of my B.Tech. It covers backend development, event handling, file operations, API development and database management using Node.js, Express.js and MongoDB.

## Student Details

- **Name:** Shreya Sawan
- **Roll Number:** 2500321540177
- **Branch:** CSE-DS-A
- **Semester:** 3rd
- **College:** ABES Engineering College, Ghaziabad

## List of Experiments

| Experiment | Description | Tools and Technologies |
|------------|-------------|------------------------|
| [Experiment 01](./Experiment%2001) | Custom EventEmitter, DOM-like event handling and visualization of the event loop | Node.js, Events Module |
| [Experiment 02](./Experiment%2002) | Perform CRUD operations on files using synchronous and asynchronous methods | Node.js, File System Module |
| [Experiment 03](./Experiment%2003) | Create a basic HTTP server that returns Hello World with headers and status code | Node.js, HTTP Module |
| [Experiment 04](./Experiment%2004) | Create a GraphQL API and perform queries and mutations | Express.js, GraphQL, GraphiQL |
| [Experiment 05](./Experiment%2005) | Implement GET, POST, PUT and DELETE HTTP methods | Node.js, HTTP Module, Postman |
| [Experiment 06](./Experiment%2006) | Create an Express server serving Home, About and Contact pages | Express.js, HTML, CSS, FS Module |
| [Experiment 07](./Experiment%2007) | Set up MongoDB and create a student database and collection | MongoDB, MongoDB Compass, Mongosh |
| [Experiment 08](./Experiment%2008) | Perform insert, find, update and delete operations on student records | MongoDB, Mongosh |
| [Experiment 09](./Experiment%2009) | Develop a Student Management System with REST API and database connectivity | Node.js, Express.js, MongoDB, Mongoose, HTML, CSS, JavaScript, Postman |

## Tools and Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Backend
- Node.js
- Express.js
- GraphQL
- REST API

### Database
- MongoDB
- Mongoose
- MongoDB Compass
- MongoDB Shell (Mongosh)

### Development and Testing Tools
- Visual Studio Code
- Postman
- GraphiQL
- Git and GitHub
- npm

## Folder Structure

Experiment/
├── Experiment 01/
│   ├── eventemitter.js
│   ├── eventmouseover.js
│   └── eventloop.js
├── Experiment 02/
│   ├── sync.js
│   └── async.js
├── Experiment 03/
│   └── http_server.js
├── Experiment 04/
│   └── server.js
├── Experiment 05/
│   └── http_method.js
├── Experiment 06/
│   ├── server_express.js
│   ├── home.html
│   ├── about.html
│   ├── contact.html
│   └── style.css
├── Experiment 07/
│   └── setup.mongodb.js
├── Experiment 08/
│   └── crud.mongodb.js
├── Experiment 09/
│   ├── studentApp.js
│   ├── studentForm.html
│   └── Student API.postman_collection.json
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- MongoDB Shell
- Visual Studio Code
- Postman

### Install Dependencies

Open the Experiment folder in VS Code and run:

```bash
npm install
```

### MongoDB Connection

Ensure that the MongoDB service is running locally.

```text
mongodb://127.0.0.1:27017/studentDB
```

## Running the Experiments

| Experiment | Command |
|------------|---------|
| 01(a) | `node "Experiment 01/eventemitter.js"` |
| 01(b) | `node "Experiment 01/eventmouseover.js"` |
| 01(c) | `node "Experiment 01/eventloop.js"` |
| 02(a) | `node "Experiment 02/sync.js"` |
| 02(b) | `node "Experiment 02/async.js"` |
| 03 | `node "Experiment 03/http_server.js"` |
| 04 | `node "Experiment 04/server.js"` |
| 05 | `node "Experiment 05/http_method.js"` |
| 06 | `node "Experiment 06/server_express.js"` |
| 07 | `mongosh --file "Experiment 07/setup.mongodb.js"` |
| 08 | `mongosh --file "Experiment 08/crud.mongodb.js"` |
| 09 | `node "Experiment 09/studentApp.js"` |

## Server Ports

| Experiment | URL |
|------------|-----|
| HTTP Server | http://localhost:3000 |
| GraphQL API | http://localhost:4000/graphql |
| HTTP Methods | http://localhost:3000/data |
| Express Website | http://localhost:3000 |
| Student Management System | http://localhost:5000 |
| Student Records | http://localhost:5000/students |

Stop the previous server using Ctrl+C before starting another server on the same port.

## REST API Endpoints

The Student Management System supports the following operations.

| HTTP Method | Endpoint | Function |
|-------------|----------|----------|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a student by ID |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

## Learning Outcomes

Through these experiments, I learned how to:

- Understand event-driven programming and the Node.js event loop.
- Perform synchronous and asynchronous file operations.
- Create and manage HTTP servers.
- Implement routing using Express.js.
- Execute GraphQL queries and mutations.
- Perform CRUD operations using MongoDB.
- Connect frontend applications with backend servers.
- Develop and test REST APIs using Postman.
- Manage project files using Git and GitHub.

## Author

**Shreya Sawan**

B.Tech - Computer Science and Engineering (Data Science)

ABES Engineering College, Ghaziabad

[GitHub Profile](https://github.com/shreya90666)