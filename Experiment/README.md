# Full Stack Development • Semester 3

Shreya Sawan | CSE-DS-A | ABES Engineering College

## Setup

Keep this folder inside your existing repository. Open Experiment in VS Code and run `npm ci` here once. Use Node.js 22 or 24 and npm. Only Experiments 7–9 require a running local MongoDB service. The shell scripts require mongosh on PATH.

Run one server at a time. Press Ctrl+C to stop it before starting another. These are local classroom demos. Use a practice database. Do not expose the servers to the public internet.

## Commands from Experiment

| Experiment | PowerShell command | What to check |
|---|---|---|
| 1(a) | `node "Experiment 01/eventemitter.js"` | Greeting and exit |
| 1(b) | `node "Experiment 01/eventmouseover.js"` | Click and mouseover |
| 1(c) | `node "Experiment 01/eventloop.js"` | Wait five seconds for the timer |
| 2 | `node "Experiment 02/sync.js"` followed by `node "Experiment 02/async.js"` | Both scripts create, read, append to and remove their own demo file. Existing demo files are protected. |
| 3 | `node "Experiment 03/http_server.js"` | Open http://localhost:3000 and inspect Network for status and headers |
| 4 | `node "Experiment 04/server.js"` | Open http://localhost:4000/graphql |
| 5 | `node "Experiment 05/http_method.js"` | Use the requests below |
| 6 | `node "Experiment 06/server_express.js"` | Open http://localhost:3000 and follow About and Contact |
| 7 | `mongosh --quiet --file "Experiment 07/setup.mongodb.js"` | Refresh Compass and expand studentDB → students |
| 8 | `mongosh --quiet --file "Experiment 08/crud.mongodb.js"` | Each run adds five records, updates one and deletes one from that batch. Four remain. The age query includes existing records. |
| 9 | `node "Experiment 09/studentApp.js"` | Open http://localhost:5000 and http://localhost:5000/students |

## Experiment 4

Run one operation at a time. Restart the server to reset the in-memory records. The lab uses express-graphql for syllabus compatibility.

```graphql
query { students { id name branch semester cgpa } }
```

```graphql
mutation { updateStudent(id:"2", name:"Shreya Sawan", cgpa:9.2) { id name cgpa } }
```

```graphql
mutation { deleteStudent(id:"1") }
```

```graphql
query { students { name cgpa } }
```

## Experiment 5

In Postman use http://localhost:3000/data for each method. Select Body → raw → Text for POST and PUT.

| Method | Body | Expected status |
|---|---|---|
| GET | Leave empty | 200 |
| POST | Hello world, I am Shreya Sawan | 201 |
| PUT | Hello world, I am Shreya Sawan, I am from India | 200 |
| DELETE | Leave empty | 200 |

## Experiment 9

The form adds and lists students. Import Student API.postman_collection.json into Postman. Send Add student first. Confirm a 201 response and a fresh studentId before running List, Get by ID, Update and Delete. Only use a new test record for the update and deletion. The server defaults to mongodb://127.0.0.1:27017/studentDB and accepts MONGO_URI and PORT environment variables. Keep private credentials out of Git.

## GitHub

From the parent repository, run `git status`, then `git add -- Experiment` and `git diff --cached --stat`. Check that only intended files are staged before committing. The nested .gitignore excludes node_modules and .env.
