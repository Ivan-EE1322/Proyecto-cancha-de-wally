import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import MyReservations from './pages/MyReservations';
import Admin from './pages/Admin';
import './styles.css';
function Layout(){return <AuthProvider><BrowserRouter><Navbar/><main className="container"><Routes>
<Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/registro" element={<Register/>}/>
<Route path="/reservar/:id" element={<ProtectedRoute><Booking/></ProtectedRoute>}/>
<Route path="/reservas" element={<ProtectedRoute><MyReservations/></ProtectedRoute>}/>
<Route path="/admin" element={<ProtectedRoute admin><Admin/></ProtectedRoute>}/>
<Route path="*" element={<Home/>}/>
</Routes></main><footer>WALLY RESERVAS · Organiza tu próximo partido</footer></BrowserRouter></AuthProvider>}
export default Layout;
