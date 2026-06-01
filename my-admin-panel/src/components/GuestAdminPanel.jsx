import React, { useState, useEffect } from "react";
import {Navigate} from 'react-router-dom'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Modal,
  Box,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import '../index.css'
import { useAuth } from "./Contex_Api/AuthProvider";


export const GuestAdminPanel = ({children}) => {
  const [guests, setGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [editData, setEditData] = useState(null);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const {setIsAuthenticated}=useAuth()
  const [redirectToLogin, setRedirectToLogin] = useState(false);
  const { isAuthenticated, userRole } = useAuth();
  const {guestAdmin}=useAuth()

// setIsAuthenticated(false)



  // Fetch guest details
  useEffect(() => {
    
    if (isAuthenticated === false || guestAdmin ===false) {
      setRedirectToLogin(true);
    } 
    else {
      // Fetch guests only if authenticated
      const fetchGuests = async () => {
        try {
          const response = await axios.get("http://localhost:3000/guest");
          setGuests(response.data.guests);
        } catch (error) {
          console.error("Error fetching guests:", error);
        }
      };

      fetchGuests();
    }
  },[isAuthenticated, userRole,guestAdmin]);

  if (redirectToLogin) {
    return <Navigate to="/login" />;
  }
  // Handle modal open/close
  const handleViewModal = (guest) => {
    setSelectedGuest(guest);
    setOpenViewModal(true);
  };

  const handleEditModal = (guest) => {
    setEditData(guest);
    setOpenEditModal(true);
  };

  const closeModals = () => {
    setOpenViewModal(false);
    setOpenEditModal(false);
  };

  // Handle input changes for editing
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  // Save edited guest information
  const saveEdit = async () => {
    try {
      await axios.put(`http://localhost:3000/guest/${editData._id}`, editData);
      setGuests((prev) =>
        prev.map((guest) =>
          guest._id === editData._id ? { ...guest, ...editData } : guest
        )
      );
      closeModals();
    } catch (error) {
      console.error("Error updating guest:", error);
    }
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Guest Admin Panel
      </Typography>
      <TableContainer component={Paper} sx={{ margin: "16px 0" }}>
  <Table size="small" sx={{ border: "1px solid #ddd", borderCollapse: "collapse" }}>
    <TableHead>
      <TableRow sx={{ borderBottom: "1px solid #ddd" }}>
        {[
          "Full Name",
          "Mobile Number",
          "Address",
          "Purpose of Visit",
          "Stay From",
          "Stay To",
          "Email ID",
          "ID Proof Number",
          "Hotel Name",
          "Hotel Address",
          "Actions",
        ].map((header) => (
          <TableCell
            key={header}
            sx={{
              fontWeight: "bold",
              padding: "8px",
              border: "1px solid #ddd",
              backgroundColor: "#f5f5f5",
            }}
          >
            {header}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
    <TableBody>
      {guests.map((guest) => (
        <TableRow key={guest._id} sx={{ borderBottom: "1px solid #ddd" }}>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.fullName}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.mobileNumber}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.address}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.purposeOfVisit}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.fromDate}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.toDate}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.email}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.idProof}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.hotel?.name}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>{guest.hotel?.address}</TableCell>
          <TableCell sx={{ padding: "8px", border: "1px solid #ddd" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleViewModal(guest)}
              sx={{ marginRight: "4px", padding: "4px 8px", fontSize: "0.8rem" }}
            >
              View
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => handleEditModal(guest)}
              sx={{ padding: "4px 8px", fontSize: "0.8rem" }}
            >
              Edit
            </Button>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>


      {/* View Modal */}
      <Modal open={openViewModal} onClose={closeModals}>
        <Box sx={{ ...modalStyle }}>
          <Typography variant="h6" gutterBottom>
            Guest Details
          </Typography>
          {selectedGuest && (
            <div>
              <Typography>Full Name: {selectedGuest.fullName}</Typography>
              <Typography>Mobile Number: {selectedGuest.mobileNumber}</Typography>
              <Typography>Address: {selectedGuest.address}</Typography>
              <Typography>Purpose of Visit: {selectedGuest.purposeOfVisit}</Typography>
              <Typography>Stay From: {selectedGuest.fromDate}</Typography>
              <Typography>Stay To: {selectedGuest.toDate}</Typography>
              <Typography>Email ID: {selectedGuest.email}</Typography>
              <Typography>ID Proof Number: {selectedGuest.idProof}</Typography>
              <Typography>Hotel Name: {selectedGuest.hotel?.name}</Typography>
              <Typography>Hotel Address: {selectedGuest.hotel?.address}</Typography>
            </div>
          )}
        </Box>
      </Modal>

      {/* print modal */}
      {/* View Modal */}
{/* View Modal */}
<Modal open={openViewModal} onClose={closeModals}>
  <Box sx={{ ...modalStyle }}>
    <Typography variant="h6" gutterBottom>
      Guest Details
    </Typography>
    {selectedGuest && (
      <div>
        {/* Printable Content */}
        <div id="printableGuestDetails" style={{ padding: "1rem" }}>
          <Typography>Full Name: {selectedGuest.fullName}</Typography>
          <Typography>Mobile Number: {selectedGuest.mobileNumber}</Typography>
          <Typography>Address: {selectedGuest.address}</Typography>
          <Typography>Purpose of Visit: {selectedGuest.purposeOfVisit}</Typography>
          <Typography>Stay From: {selectedGuest.fromDate}</Typography>
          <Typography>Stay To: {selectedGuest.toDate}</Typography>
          <Typography>Email ID: {selectedGuest.email}</Typography>
          <Typography>ID Proof Number: {selectedGuest.idProof}</Typography>
          <Typography>Hotel Name: {selectedGuest.hotel?.name}</Typography>
          <Typography>Hotel Address: {selectedGuest.hotel?.address}</Typography>
        </div>

        {/* Print Button - Hidden in Print Mode */}
        <div className="printButtonContainer" style={{ marginTop: "1rem" }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              const printContent = document.getElementById("printableGuestDetails").innerHTML;
              const originalContent = document.body.innerHTML;

              document.body.innerHTML = printContent; // Set body content to modal content
              window.print(); // Trigger the print dialog
              document.body.innerHTML = originalContent; // Restore the original content
              window.location.reload(); // Reload the page to reset state
            }}
          >
            Print
          </Button>
        </div>
      </div>
    )}
  </Box>
</Modal>


      {/* Edit Modal */}
      <Modal open={openEditModal} onClose={closeModals}>
        <Box sx={{ ...modalStyle }}>
          <Typography variant="h6" gutterBottom>
            Edit Guest Details
          </Typography>
          {editData && (
            <form style={{ maxHeight: "400px", overflowY: "auto" }}>
              <TextField
                label="Full Name"
                name="fullName"
                value={editData.fullName}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Mobile Number"
                name="mobileNumber"
                value={editData.mobileNumber}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Address"
                name="address"
                value={editData.address}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Purpose of Visit"
                name="purposeOfVisit"
                value={editData.purposeOfVisit}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Stay From"
                name="fromDate"
                value={editData.fromDate}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Stay To"
                name="toDate"
                value={editData.toDate}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Email ID"
                name="email"
                value={editData.email}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <TextField
                label="ID Proof Number"
                name="idProof"
                value={editData.idProof}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />
              <Button
                variant="contained"
                color="primary"
                onClick={saveEdit}
                style={{ marginTop: "1rem" }}
              >
                Save Changes
              </Button>
            </form>
          )}
        </Box>
      </Modal>
    </div>
  );
};

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

export default GuestAdminPanel;
