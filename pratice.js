const EventEmitter = require('events');

// Create EventEmitter object
const student = new EventEmitter();

// Create studentRegistered event
student.on('studentRegistered', (name, rollNo) => {
    console.log("Student Registered Successfully!");
    console.log("Name:", name);
    console.log("Roll Number:", rollNo);
});

// Create studentLogout event
student.on('studentLogout', (name) => {
    console.log(name, "has logged out successfully.");
});

// Trigger events
student.emit('studentRegistered', 'Rahul Sharma', 101);

student.emit('studentLogout', 'Rahul Sharma');