const express=require('express')
const app=express()
app.use(express.json())

let student=[
    {id:1,name:"Amit",course:"CSE"},
    {id:2,name:"Rahul",Course:"AIML"},
    
]