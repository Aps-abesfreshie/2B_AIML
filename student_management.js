class Student {
    
    static count = 0;

    
    constructor(rollNo, name, marks) {
        this.rollNo = rollNo;
        this.name = name;
        this.marks = marks;

        
        Student.count++;
    }
    display(){
        console.log(`Name: ${this.name}`)
        console.log(`Roll No:${this.rollNo}`)
        console.log(`Marks:${this.marks}`)

        if(this.marks>40){
            console.log("Student is Passed")
        }
        else{
            console.log("Student is Failed")
        }
    }

}

let s1=new Student(101,"Abhay",67)
let s2=new Student(102,"Rahul",87)
let s3=new Student(103,"Gaurav",97)

s1.display();
s2.display();
s3.display();

console.log(Student.count);


