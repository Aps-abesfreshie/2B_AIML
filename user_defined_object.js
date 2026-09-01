// let student={
//         first:"Abhay",
//         last:"Pratap Singh",
//         city:"Auraiya",
//         pincode:206122,
//         salary:function(){
//             document.write("salary");

//         },
//         subject:["Data Visulation","Dsa","Web d","oops"],

// }
// console.log(student.subject[0])
// console.log(student.salary)
// console.log(student)

// let student1 =new Object();
// student1.name="Abhay Pratap"
// student1.pincode=206122


// function student(Name,RollNo,Pincode,city){
//     this.Name=Name;
//     this.RollNo=RollNo;
//     this.pincode=this.pincode;
//     this.city=city;
// }
// let s1=new student("Abhay",101,206122,"Auraiya");
// let s2=new student("Vivek",102,201204,"Modinagar")
// s1.display()
class student{
    constructor(name,pincode){
        this.name=name;
        this.pincode=pincode;
    }
    display(){
        console.log(this.name);
        console.log(this.pincode);
    }
}