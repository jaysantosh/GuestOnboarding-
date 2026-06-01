let Guest=require('../../models/guest')
async function GuestDetailsController(req,resp)
{
    const GuestData = await Guest.find().populate('hotel', 'name logo address'); // Populating hotel data
    resp.status(200).json({
      message: 'Guests fetched successfully!',
      guests:GuestData,
    });
}
module.exports=GuestDetailsController