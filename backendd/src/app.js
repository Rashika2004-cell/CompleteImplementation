const express=require('express')
const cors= require('cors') 
const app=express()

app.use(cors({origin:'http://localhost:5173'}));
app.use(express.json()); //millware
app.use(express.static('./public/dist')) //static file serve krne ke liye,, 
//.static()->ke andhar jo bhi folder ho unko publicaly available bana deti hai--> 
// sari js, css,html file ko allowed kr dedti h
//deploy kr deta h
//or frontend ko show kr deta h,,
//fir ek hi backndd ki localhost:3000 se sab dekh sakte h 2 site pr kam nhi krna padhta.

const noteModel=require('./models/note.models.js')



app.post('/api/notes',async(req,res)=>{

const {title,description}=req.body;

const notes=await noteModel.create({title,description})
res.status(201).json({Message:"Note Created" ,notes})
})

app.get('/api/notes',async(req,res)=>{

  const notes=await noteModel.find()
    res.status(200).json({ message:"data fetched" , notes})
})

app.delete('/api/notes/:id' , async(req,res)=>{

 const id= req.params.id;

 await noteModel.findByIdAndDelete(id)
res.status(200).json({message:"Content successfully deleted"})
})

app.patch('/api/notes/:id' ,async(req,res)=>{
const id= req.params.id
const {description}= req.body;  

await noteModel.findByIdAndUpdate(id,{description})

res.status(200).json({message:"Update successfully"})

})

app.use("*name", (req,res)=>{
//  res.send("Wild card api..404Found")  //if api not valid then use wild card

//jo public folder me html file hoti h usko send karate h
//html tk jane ke liye absolute path cahiye hota h,,

res.sendFile(path.join(__dirname, ".." , "/public/dist/index.html"));
//__dirname  //jis file me likha uske folder(src) tk ka path
//".."  //folder se bahar nikal kr, index.html jis folder me h usko access krne ke liye
//public->dist ka path jaha file cahiye ho.


})

module.exports=app;


