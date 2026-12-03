
import { Routes, Route } from "react-router-dom";

// auth
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/Login";


export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login />} />
           
        </Routes>
    );
}