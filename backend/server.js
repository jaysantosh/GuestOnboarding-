const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
let path=require('path')
let bodyParser=require('body-parser')
let cookieParser=require('cookie-parser')
let ApplicationRoutes=require("./routes/ApplicationRoutes")

const app=express()

mongoose.connect("mongodb://localhost:27017/GuestOnboarding")
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:3001",
    credentials:true,
}))
app.use(cookieParser())
app.use(bodyParser.json())



ApplicationRoutes(app)


app.listen(3000)