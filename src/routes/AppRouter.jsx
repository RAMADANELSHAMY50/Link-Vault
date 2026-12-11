
import { Routes, Route } from "react-router-dom";

// auth
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/Login";
import ForgetPassword from "../pages/Auth/ForgetPassword";
import ResetPassword from "../pages/Auth/ResetPassword";
import OTPVerification from "../pages/Auth/OTPVerification";
import Home from "../pages/home";


export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forget-password" element={<ForgetPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/OTPVerification" element={<OTPVerification />} />
            <Route path="/home" element={<Home />} />
        </Routes>
    );
}