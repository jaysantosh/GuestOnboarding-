import React, { useState, useEffect } from 'react';
import {
  Container,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from '@mui/material';
import axios from 'axios';
import { useAuth } from './Contex_Api/AuthProvider';
import { Navigate } from 'react-router-dom';

export const MainAdminPanel = () => {
  const [hotels, setHotels] = useState([]);
  const [hotelData, setHotelData] = useState({
    name: '',
    address: '',
    logo: null,
  });
  const { isAuthenticated, userRole ,mainAdmin} = useAuth();
  const [redirectToLogin, setRedirectToLogin] = useState(false);

  // Fetch hotels on component mount
  useEffect(() => {
    console.log(isAuthenticated)
    console.log(mainAdmin)
    if (isAuthenticated === false || mainAdmin===false) {
      setRedirectToLogin(true); // Redirect if not authenticated or not a guest admin
    }
    fetchHotels();
  }, [isAuthenticated, userRole,mainAdmin]);
  if (redirectToLogin) {
    return <Navigate to="/login" />;
  }

  const fetchHotels = async () => {
    try {
      const response = await axios.get('http://localhost:3000/hotel');
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHotelData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setHotelData((prev) => ({ ...prev, logo: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    console.log(hotelData.name)
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', hotelData.name);
    formData.append('address', hotelData.address);
    formData.append('logo', hotelData.logo);
//  let FormData={
//   name:hotelData.name,
//   logo:hotelData.logo,
//   address:hotelData.address
//  }


    try {
      const response = await axios.post('http://localhost:3000/hotel',formData );
      setHotels((prev) => [...prev, response.data.hotel]);
      setHotelData({ name: '', address: '', logo: null });
    } catch (error) {
      console.error('Error adding hotel:', error);
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom style={{marginTop:'2rem'}}>
        Main Admin Panel
      </Typography>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <TextField
          label="Hotel Name"
          name="name"
          value={hotelData.name}
          onChange={handleInputChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Address"
          name="address"
          value={hotelData.address}
          onChange={handleInputChange}
          fullWidth
          margin="normal"
          required
        />
        <Button variant="contained" component="label">
          Upload Logo
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>
        <Button type="submit" variant="contained" color="primary" style={{ marginLeft:'1rem'}}>
          Add Hotel
        </Button>
      </form>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell style={{fontWeight: 'bold'}}>Hotel Name</TableCell>
              <TableCell style={{fontWeight: 'bold'}}>Address</TableCell>
              <TableCell style={{fontWeight: 'bold'}}>Logo</TableCell>
              <TableCell style={{fontWeight: 'bold'}}>QR Code</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {hotels.map((hotel) => (
              <TableRow key={hotel._id}>
                <TableCell>{hotel.name}</TableCell>
                <TableCell>{hotel.address}</TableCell>
                <TableCell>
                  {
                    <img src={`http://localhost:3000/${hotel.logo.replace(/\\/g, '/')}`} alt="Logo" width="200" height="180" />
                  }
                </TableCell>
                <TableCell>
                  {/* {hotel.qrCodeUrl && (
                    <a href={hotel.qrCodeUrl} target="_blank" rel="noopener noreferrer">
                      View QR Code
                    </a>
                  )} */}
                  {hotel.qrCodeUrl && (
              <button onClick={() => handleOpenQrCode(hotel.qrCodeUrl)}
                  style={{
                      backgroundColor: "transparent",
                      border: "none",
                      color: "blue",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                View QR Code
              </button>
            )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

const handleOpenQrCode = (qrCodeData) => {
  const newWindow = window.open();
  if (newWindow) {
    newWindow.document.write(
      `<html><body style="margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh;">
        <img src="${qrCodeData}" alt="QR Code" style="max-width: 100%; max-height: 100%;" />
      </body></html>`
    );
    newWindow.document.close();
  }
};
