
import { Routes, Route } from "react-router-dom";

// auth
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/Login";
import ForgetPassword from "../pages/Auth/ForgetPassword";


export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forget-password" element={<ForgetPassword />} />
        </Routes>
    );
}