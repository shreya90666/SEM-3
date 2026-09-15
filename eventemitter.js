const EventEmitter = require('events');
const myEmitter = new EventEmitter();
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js`);
});
myEmitter.on('exit',() => {
    console.log("lets die ");
});
myEmitter.emit('greet','2nd year');
myEmitter.emit('exit');