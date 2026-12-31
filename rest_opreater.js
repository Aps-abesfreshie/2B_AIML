function Sum(...value){
    let total=0;
    for(let n of value){
        total=total+n;
    }
    return total;

}


// let s=Sum(10,20,30)
// console.log(s)
console.log(Sum(10,20,30));
function Sum(name,...value){
    let total=0;
    for(let n of value){
        total=total+n;
    }
    return total;

}
Sum("Abhay",10,20,30)
console.log(name)
console.log(total)

