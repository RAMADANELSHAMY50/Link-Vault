
import axiosInstance from "../api/axiosInstance";

export const signup = (data) => {
    return axiosInstance.post("/auth/signup", data);
};

export const verifyOTP = (data) => {
    return axiosInstance.post("/auth/verify-otp", data);
};

export const resendOTP = (data) => {
    return axiosInstance.post("/auth/resend-otp", data);
};

export const login = (data) => {
    return axiosInstance.post("/auth/login", data);
};

export const forgotPassword = (data) => {
    return axiosInstance.post("/auth/forgot-password", data);
};

export const resetPassword = (data) => {
    return axiosInstance.post("/auth/reset-password", data);
};
