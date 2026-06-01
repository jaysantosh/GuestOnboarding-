const USERNAME = "admin";
const PASSWORD = "password123";

// Middleware to check authentication
const authenticate = (req, res, next) => {
  const { auth } = req.cookies;
  if (auth === "authenticated") {
    next();
  } else {
    res.status(401).json({ success: false, message: "Unauthorized" });
  }
}
module.exports=authenticate