const Guest = require('../../models/guest');

async function GuestUpdateController(req, res) {
  try {
    const { id } = req.params; // Extract guest ID from the request parameters
    const updatedData = req.body; // Extract updated data from the request body

    // Find the guest by ID and update with the new data
    const updatedGuest = await Guest.findByIdAndUpdate(id, updatedData, {
      new: true, // Return the updated document
      runValidators: true, // Run validation on the new data
    });

    if (!updatedGuest) {
      return res.status(404).json({ message: "Guest not found" });
    }

    res.status(200).json({
      message: "Guest updated successfully",
      guest: updatedGuest,
    });
  } catch (error) {
    console.error("Error updating guest:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
}

module.exports = GuestUpdateController;
