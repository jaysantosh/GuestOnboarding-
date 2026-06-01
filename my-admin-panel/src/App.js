import React from 'react';
import {BrowserRouter,Route,Routes,Navigate} from 'react-router-dom'
import {MainAdminPanel} from './components/MainAdminPanel';
import { ThankYou } from './components/ThankYou';
import {LandingPage} from './components/LandingPage';
import {GuestAdminPanel} from './components/GuestAdminPanel'
import Login from './components/Login';
import { AuthProvider } from './components/Contex_Api/AuthProvider';

const App = () => {
  return (
   <AuthProvider>
    <BrowserRouter>
        <Routes>
            <Route path="/main-admin" element={<MainAdminPanel/>}></Route>
            <Route path='/hotel/:hotelId' element={<LandingPage/>}></Route>
            <Route path="/thank-you" element={<ThankYou/>}></Route>
            {/* <Route path="/guests" element={<GuestAdminPanel/>}></Route> */}
            <Route
            path="/guests"
            element={
             
                <GuestAdminPanel />
              
            }></Route>
            <Route path="/login" element={<Login/>}></Route>
        </Routes>
    </BrowserRouter>
    </AuthProvider>

  );
};

export default App;
