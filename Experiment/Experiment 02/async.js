const fs = require('fs').promises;
const path = require('path');
const file = path.join(__dirname, 'async-demo.txt');
async function main() {
    await fs.writeFile(file, 'Welcome to FSD', { flag: 'wx' });
    console.log('File created');
    console.log('Read:', await fs.readFile(file, 'utf8'));
    await fs.appendFile(file, '\nSemester: 3');
    console.log('Updated:', await fs.readFile(file, 'utf8'));
    await fs.unlink(file);
    console.log('File deleted');
}
main().catch(console.error);
