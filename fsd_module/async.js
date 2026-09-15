const fs = require('fs');

// Create/write a file
fs.writeFile(
    'sample.txt',
    'Welcome to full stack development',
    (err) => {
        if (err) {
            console.log('Error creating file:', err);
            return;
        }
        console.log('File created successfully!');
    }
);

// Read the file
fs.readFile('sample.txt', 'utf8', (err, data) => {
    if (err) {
        console.log('Error reading file:', err);
        return;
    }

    console.log('File content:', data);
});
fs.appendFile('sample.txt','\nSemester :3',(err) =>{
    if (err){
        console.log('error updating file: ',err);

    }else{
        console.log('\n3.file updated successfuly!');

    }
})
fs.readFile('sample.txt', 'utf8', (err, data) => {
    if (err) {
        console.log('Error reading file:', err);
        return;
    }

    console.log('File content:');
    console.log(data);
})
//delete
const fs = require('fs');

fs.writeFile('example.txt', 'Hello World', (err) => {
    if (err) {
        console.log(err);
        return;
    }
fs.unlink('example.txt',(err) =>{
    if(err){
        console.error('error deleting file :',err);
    }else
        console.log('\n4.file deleted successfully!');
 });
});

