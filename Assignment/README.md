# Full Stack Development Assignments

**Shreya Sawan** · CSE-DS-A · Semester 3 · ABES Engineering College

| Assignment | What it does | Tools |
| --- | --- | --- |
| [1. JavaScript quiz](Assignment%201/) | Collects student details, checks five answers and shows the score with a restart option. | HTML, CSS, JavaScript, DOM events |
| [2. Student activity](Assignment%202/) | Simulates login, assignment submission, logout and exit. | Node.js, EventEmitter |
| [3. Express website](Assignment%203/) | Logs the request method and path before serving Home, About and Contact pages. | Express, middleware, HTML, CSS |
| [4. Student API](Assignment%204/) | Adds, lists, updates and deletes students using their roll numbers. | Node.js, Express, JavaScript Map, Postman |

## Run locally

Open this folder in VS Code. Run the commands from the directory containing this README. Install Node.js and npm before running the server examples.

1. Open [index.html](Assignment%201/index.html) in a browser. Fill in the form and use the mouse or keys 1–4 to answer. Enter advances after a selection.
2. Run `npm run events` to see the four events in the terminal.
3. Run `npm ci` once to install the shared dependencies, then `npm run website`. Visit [Home](http://127.0.0.1:3000/), [About](http://127.0.0.1:3000/about) and [Contact](http://127.0.0.1:3000/contact). Check the terminal for the middleware log.
4. Stop the website with **Ctrl+C** before running `npm run api`. Both programs use port 3000. Import [Student API](Assignment%204/Student.postman_collection.json) into Postman. Send the requests in order.

### Student API

Base URL is `http://127.0.0.1:3000`. Use **Body → raw → JSON** for POST and PUT.

| Method | Path | Example body | Expected status |
| --- | --- | --- | --- |
| POST | `/students` | `{"name":"Shreya","rollno":"2500321540177"}` | 201 |
| GET | `/students` | — | 200 |
| PUT | `/students/2500321540177` | `{"name":"Shreya Sawan"}` | 200 |
| DELETE | `/students/2500321540177` | — | 200 |

The API stores records in memory. Restarting the server clears them. A duplicate roll number returns 409. Updating or deleting an unknown roll number returns 404.

### Optional MongoDB exercise

Assignment 3 also includes a separate database practice script. With MongoDB running locally and MongoDB Shell installed, run `mongosh --file "Assignment 3/playground-2.mongodb.js"`. It inserts a sample record in `college_db.students` only if that roll number is missing. Neither Express server requires MongoDB.

## Learning Outcomes

- Understanding event-driven programming in Node.js.
- Working with DOM manipulation and JavaScript events.
- Implementing middleware and routing using Express.js.
- Performing CRUD operations using REST APIs.
- Testing API endpoints using Postman.
- Managing projects using Git and GitHub.