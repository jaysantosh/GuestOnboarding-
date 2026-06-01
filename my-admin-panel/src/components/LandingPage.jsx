import React, { useState, useEffect } from 'react';
import { useParams,useNavigate} from 'react-router-dom'; // Import useParams
import axios from 'axios';
import { Container, Typography, TextField, Button, Grid, MenuItem, Select, InputLabel, FormControl } from '@mui/material';

export const LandingPage = () => {
  const { hotelId } = useParams(); // Use useParams to get hotelId from the URL
  const [hotel, setHotel] = useState(null);
  const navigate=useNavigate()
  const [guestData, setGuestData] = useState({
    hotel:'',
    fullName: '',
    mobileNumber: '',
    address: '',
    purposeOfVisit: '',
    fromDate: '',
    toDate: '',
    email: '',
    idProof: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGuestData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      guestData.hotel=hotelId
      const response = await axios.post('http://localhost:3000/guest', guestData);
      console.log('Guest data submitted successfully:', response.data);
      // Optionally reset the form
      setGuestData({
        fullName: '',
        mobileNumber: '',
        address: '',
        purposeOfVisit: '',
        fromDate: '',
        toDate: '',
        email: '',
        idProof: '',
      });
      navigate('/thank-you');
    } catch (error) {
      console.error('Error submitting guest data:', error);
    }
  };
  

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/hotel/${hotelId}`);
        setHotel(response.data);
      } catch (error) {
        console.error('Error fetching hotel details:', error);
      }
    };
    fetchHotel();
  }, [hotelId]);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Guest Landing Page
      </Typography>
      
      {hotel && (
        <div>
          <Typography variant="h5">{hotel.name}</Typography>
          <img
            src={`http://localhost:3000/${hotel.logo.replace(/\\/g, '/')}`}
            alt="Hotel Logo"
            width="100"
            height="100"
          />
          <Typography variant="body1">{hotel.address}</Typography>
        </div>
      )}

      {/* Rest of the form and logic */}
      {(
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                name="fullName"
                value={guestData.fullName}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Mobile Number"
                name="mobileNumber"
                value={guestData.mobileNumber}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Address"
                name="address"
                value={guestData.address}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Purpose of Visit</InputLabel>
                <Select
                  name="purposeOfVisit"
                  value={guestData.purposeOfVisit}
                  onChange={handleChange}
                  required
                >
                  <MenuItem value="Business">Business</MenuItem>
                  <MenuItem value="Personal">Personal</MenuItem>
                  <MenuItem value="Tourist">Tourist</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Stay From"
                name="fromDate"
                type="date"
                value={guestData.fromDate}
                onChange={handleChange}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Stay To"
                name="toDate"
                type="date"
                value={guestData.toDate}
                onChange={handleChange}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Email ID"
                name="email"
                value={guestData.email}
                onChange={handleChange}
                fullWidth
                required
                type="email"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="ID Proof Number"
                name="idProof"
                value={guestData.idProof}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>

            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="primary">
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      )}
    </Container>
  );
};


