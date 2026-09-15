const fs = require("fs").promises;
async function writeFile(){
    try{
        await fs.writeFile("promise.txt","HELLO STUDENTS!");
        console.log("file created succesfully ");
    }catch(error)
    {
        console.log("error :",error);
    }
}
writeFile();
//read file 
async function readFile(){
    try{
        const data = await fs.readFile("promise.txt","utf8");
        console.log("file content :");
        console.log(data);

    }
    catch(error){
        console.log("error :" , error);
    }
   
} readFile();
//update
async function appnedFile(){
    try {
        await fs.appendFile("promise.txt" , "\nwelcome to fsd training ")
        console.log("data appended successfully ");
    }
}