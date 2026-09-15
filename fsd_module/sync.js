const fs = require('fs');
 fs.writeFileSync('secastudent.txt','This is the exp 2','utf8');//write wala 
 console.log('file is written successfully');
  console.log (fs.readFileSync('secastudent.txt','utf8'));
fs.appendFileSync('secastudent.txt','\nNow append','utf8');
console.log(fs.readFileSync('secastudent.txt','utf8'));
//fs.unlinkSync('example2.txt');
//console.log('file is deleted succesfully here');


if(fs.existsSync('secastudent.txt')){
    console.log('file exists');
}
else {
    console.log('file doesnt exist.need to create this file');
}