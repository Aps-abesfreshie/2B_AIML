// class Hello{
//     constructor()
//     {
//         console.log("Hello constructor");
//     }
// }
// class Hi extends Hello{
    
//     constructor(){
//         super();
//         console.log("Hi constructor")
//     }
// }
// let h1=new Hi();
class Hello{
    info()
    {
        console.log("Hello constructor");
    }
}
class Hi extends Hello(){
    
    constructor(){
        info()
        {
            super.info();
         console.log("Hi constructor")
        } 
    }
}
let h1=new Hi();
h1.info();