let mongoose=require('mongoose')
let HotelSchema=new mongoose.Schema({
    name:String,
    logo:String,
    address:String,
    qrCodeUrl: { type: String }
})

module.exports=mongoose.model("Hotel",HotelSchema)