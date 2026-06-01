let mongoose=require("mongoose")

const guestSchema = new mongoose.Schema({
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel', // Reference to the hotel document
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    mobileNumber: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    purposeOfVisit: {
      type: String,
      enum: ['Business', 'Personal', 'Tourist'], // Dropdown options
      required: true,
    },
    fromDate: {
      type: Date,
      required: true,
    },
    toDate: {
      type: Date,
      required: true,
    },
    email: {
      type: String,
      required: true,
      // unique: true, // To ensure unique email addresses
      match: [/\S+@\S+\.\S+/, 'Please enter a valid email address'], // Email validation
    },
    idProof: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now, // Auto-generate creation date
    },
  });
  
  const Guest = mongoose.model('Guest', guestSchema);
  module.exports=Guest
  