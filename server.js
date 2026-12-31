const express = require('express');
//create express app
const app = express();
//middleware
app.use(express.json());

let students = [
    {
        id : 1,
        name : "Swarit Sahu",
        age : 20,
        major : "Computer Science"
    },
    {
        id : 2,
        name : "Vikas Rathore",
        age : 22,
        major : "Mathematics"
    },
    {
        id : 3,
        name : "Royal vashishth",
        age : 21,
        major : "Physics"
    }

];
//1 fetch all students
app.get('/students',(req,res)=>{
    
    res.json(students);
});
//2 fetch student by id
app.post('/students',(req,res)=>{
    const newStudent = req.body;
    newStudent.id = students.length + 1;
    students.push(newStudent);
    res.status(201).json(newStudent);
});
//3 update student by id
app.put('/students/:id',(req,res)=>{
    const studentId = parseInt(req.params.id);
    const updatedStudent = req.body;
    const studentIndex = students.findIndex(student => student.id === studentId);
    if(studentIndex === -1){
        return res.status(404).json({error:"Student not found"});
    }
    students[studentIndex] = {...students[studentIndex], ...updatedStudent};
    res.json(students[studentIndex]);
});
//4 delete student by id
app.delete('/students/:id',(req,res)=>{
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(student => student.id === studentId);
    if(studentIndex === -1){
        return res.status(404).json({error:"Student not found"});
    }
    students.splice(studentIndex,1);
    res.json({message:"Student deleted successfully"});
});
//start the server
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});