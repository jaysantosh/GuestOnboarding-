let Guest=require("../../models/guest")
async function GuestRegistrationController(req,resp)
{
    let {hotel,fullName,mobileNumber,address,purposeOfVisit,fromDate,toDate,email,idProof}=req.body
    let newGuest=new Guest({
        hotel,
        fullName,
        mobileNumber,
        address,
        purposeOfVisit,
        fromDate,
        toDate,
        email,
        idProof
    })
    let result=await newGuest.save()
    resp.json(result)
}
module.exports=GuestRegistrationController