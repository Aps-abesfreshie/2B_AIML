// class Hello {
//     constructor(name) {
//         this.faculty = "Abhay";
//         this.empname = name;
//         console.log(this.empname);
//     }
// }

// let h = new Hello("Rahul");
// // 
// console.log(h.faculty); 
// class Hello{
//     faculty="Abhay";
// }
// let h=new Hello();
// console.log(h.faculty)

// class student{
//     constructor(Roll,name,year){
//         this.Rollnumber=Roll;
//         this.Name=name;
//         this.Year=year;
//     }
//      static display(){
//       console.log(this.Rollnumber);
//       console.log(this.Name);
//       console.log(this.Year);




//     }
// }


// let S1=new student();
// let S2=new student(101,"Abhay","2ND")
// let s3=new student(102,"rahul","2nd")
// student.display()
// student.display()


class student{
    static Fname="Abhay";
    static Lname="Pratap";

    display(){
        console.log(student.Fname)
        console.log(student.Lname)
    }
}

let s1=new student();
s1.display();