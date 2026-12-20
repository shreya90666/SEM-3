const EventEmitter = require("events");
const student = new EventEmitter();
// Login event
student.on("login", () => {
    console.log("Shreya Sawan logged in successfully");
});
// Assignment event
student.on("assignment", () => {
    console.log("Assignment submitted");
});
// Logout event 
student.on("logout", () => {
    console.log("Shreya Sawan logged out");
});
// Exit event
student.on("exit", () => {
    console.log("Exiting application");
});
// Trigger events
student.emit("login");
student.emit("assignment");
student.emit("logout");
student.emit("exit");