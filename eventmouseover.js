const{ EventEmitter }  = require ('events');
class Button extends EventEmitter {}
const button = new Button();//button - object ,calls the class Button
button.on('click' , () => console.log ('button clicked !'));
button.on('mouseover',() => console.log ('mouse ke upar button '));
button.emit('click');
button.emit('mouseover');
