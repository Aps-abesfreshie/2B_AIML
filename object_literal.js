// let name="Abhay";
// let rollNumber="07";
// let data={
//     name,
//     rollNumber

// }
// console.log(data.name)
// console.log(data.rollNumber)


let f="firstName"
let l="lastName"

let data={
    [f]:"Abhay",
    [l]:"Singh",
    Show(){
        console.log(this.firstName)
        console.log(this.lastName)
    }
}
console.log(data.Show());
