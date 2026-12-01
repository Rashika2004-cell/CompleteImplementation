
require('dotenv').config() //inner env file ke variable ko use krne ke liye use krte h

const cors= require('cors') //cors is use to connect to differnt site for backend and frontend

const app=require('./src/app.js')

app.use(cors()) //use to connect with other website(frontent run on 5173 port site,,backend is run on)

const connectDB=require('./src/config/database.js')
connectDB();

app.listen(3000,()=>{
    console.log("Server is running..")
})

