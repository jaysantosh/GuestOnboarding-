let Hotel=require("../../models/Hotel")
async function HotelPageController(req,resp)
{
    const hotelId = req.params.id;
    const hotel = await Hotel.findById(hotelId);

    if (!hotel) {
      return res.status(404).send('Hotel not found');
    }

    // Render a landing page with hotel details
    resp.send( {
      hotelId: hotel._id,
      name: hotel.name,
      logo: hotel.logo,
      address: hotel.address,
    });
}
module.exports=HotelPageController