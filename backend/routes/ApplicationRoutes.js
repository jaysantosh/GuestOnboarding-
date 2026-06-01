let HomePageController=require("../controller/MainAdmin/HomePageController")
let HotelRegistrationController=require("../controller/MainAdmin/HotelRegistrationController")
let GetHotelController=require("../controller/MainAdmin/GetHotelController")
let HotelPageController=require('../controller/MainAdmin/HotelPageController')
let GuestRegistrationController=require("../controller/Guest/GuestRegistrationController")
let GuestDetailsController=require("../controller/GuestAdmin/GuestDetailsController")
let GuestEditController=require("../controller/GuestAdmin/GuestEditController")
let Authenticate=require('../middleware/authenticate')
let Login=require("../controller/Auth/Login")
function ApplicationRoutes(app){

    //Main Admin
    app.get("/",HomePageController)
    app.post("/hotel",HotelRegistrationController)
    app.get("/hotel",GetHotelController)
    app.get("/hotel/:id",HotelPageController)

    //Guest
    app.post("/guest",GuestRegistrationController)
    app.get("/guest",GuestDetailsController)
    app.put("/guest/:id",GuestEditController)


    //Authentication
    app.post("/login",Login)

}
module.exports=ApplicationRoutes