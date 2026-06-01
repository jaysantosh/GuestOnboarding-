import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "./Contex_Api/AuthProvider";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setIsAuthenticated,setMainAdmin,setGuestAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/login",
        { username, password },
        { withCredentials: true }
      );

      if (response.data.success) {
        setIsAuthenticated(true);
        if(response.data.mainAdmin)
        setMainAdmin(true)
        else
        setGuestAdmin(true)
        // setUserRole(response.data.role); 
        
        console.log(response.data.guestAdmin)
        console.log(response.data.mainAdmin)
         // Store the role (either 'guestAdmin' or 'mainAdmin')
        // navigate(response.data.role === 'mainAdmin' ? "/main-admin" : "/guests");
        if(response.data.mainAdmin)
          navigate("/main-admin")
        else
        navigate("/guests")
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Invalid credentials or server error.");
    }
  };

  return (
    <Paper
    elevation={3}
    sx={{
      maxWidth: 400,
      margin: "auto",
      padding: 4,
      marginTop: "4rem",
      borderRadius: "8px",
    }}
  >
    <Typography variant="h4" align="center" gutterBottom>
      Login
    </Typography>
    <Box component="form" onSubmit={handleLogin} sx={{ mt: 2 }}>
      <TextField
        fullWidth
        label="Username"
        variant="outlined"
        margin="normal"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <TextField
        fullWidth
        label="Password"
        variant="outlined"
        margin="normal"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <Button
        type="submit"
        fullWidth
        variant="contained"
        color="primary"
        sx={{ mt: 2, py: 1 }}
      >
        Login
      </Button>
    </Box>
  </Paper>
  );
};

export default Login;
