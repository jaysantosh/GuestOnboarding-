let Hotel=require("../../models/Hotel")
async function GetHotelController(req,resp)
{
    let hotels=await Hotel.find() 
    resp.send(hotels)
}
module.exports=GetHotelController