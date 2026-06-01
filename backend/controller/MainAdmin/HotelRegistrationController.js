let Hotel = require("../../models/Hotel");
let QRCode = require("qrcode");
let path = require("path");
let multer = require("multer");

// Define storage configuration for multer inside the controller
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/"); // Set the upload folder path
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Append timestamp to filename
  },
});

// Initialize multer with the storage configuration
const upload = multer({ storage: storage });

async function HotelRegistrationController(req, resp) {
  // Use the multer middleware for handling the file upload
  upload.single("logo")(req, resp, async (err) => {
    if (err) {
      return resp.status(500).json({ message: "Error uploading logo", error: err });
    }

    // Extract hotel details from the request body
    let { name, address } = req.body;
    let logo = req.file ? req.file.path : null;  // Get the path of the uploaded logo image

    if (!logo) {
      return resp.status(400).json({ message: "Logo is required" });
    }

    try {
      // Create a new hotel document with the details and logo
      const newHotel = new Hotel({ name, logo, address });
      let result = await newHotel.save();

      // Generate a unique landing page URL for the hotel
      const landingPageUrl = `${req.protocol}://${req.get("host")}/hotel/${newHotel._id}`;

      // Generate the QR code
      const qrCodeUrl = await QRCode.toDataURL(landingPageUrl);

      // Save the QR code URL in the hotel document
      newHotel.qrCodeUrl = qrCodeUrl;
      await newHotel.save();

      // Return the success response with the hotel and QR code URL
      resp.status(201).json({
        message: "Hotel created successfully!",
        hotel: newHotel,
        qrCodeUrl, // Return QR code URL to frontend if needed
      });
    } catch (err) {
      resp.status(500).json({ message: "Error creating hotel", error: err });
    }
  });
}

module.exports = HotelRegistrationController;
