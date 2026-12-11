
import { Link, useNavigate } from "react-router-dom";
import * as YUP from "yup";
import {
    Mail,
    UserPlus,
    ArrowLeft,
} from "lucide-react";

import Input from "../../components/Auth/Input";
import Form from "../../components/Auth/Form";
import Button from "../../components/Auth/Button";

import Password_Recovery from "../../assets/password_Recovery.png";
import toast from "react-hot-toast";
import { useState } from "react";
import { forgotPassword } from "../../services/authService";

export default function ForgetPassword() {
    const [isLoading, setisLoding] = useState(false);
    const navigate = useNavigate();


    const initialValues = {
        email: "",
    };

    const handleSubmit = async (values) => {
        if (isLoading) return;

        try {
            setisLoding(true);

            const response = await forgotPassword({
                email: values.email,
            });

            console.log("Forgot Password Response:", response.data);

            toast.success(
                response.data?.message || "Verification code sent successfully."
            );

            navigate("/OTPVerification", {
                state: { 
                    email: values.email,
                    from: "forgot-password",
                 }
            });

        } catch (error) {
            const message = error.response?.data?.message;

            toast.error(message || "Failed to send verification code.");

            console.error(
                "Forgot Password Error:",
                error.response?.data || error
            );

        } finally {
            setisLoding(false);
        }
    };
    const forgotPasswordSchema = YUP.object({
        email: YUP.string()
            .email("Invalid email address")
            .required("Email is required"),
    });

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10">

            {/* Header */}
            <header className="text-center mb-6 max-w-md w-full">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full border border-border-head bg-bg-heading text-text-heading text-xs font-medium">
                    <img src={Password_Recovery} alt="" className="w-4 h-4 object-contain" />
                    Password Recovery
                </div>

                <h1 className="text-3xl font-extrabold text-text-primary mb-2 tracking-tight">
                    Reset your password
                </h1>

                <p className="text-sm leading-6 text-text-secondary">
                    Forgot your password? Enter your email address and we will
                    send you a 4-digit verification code to reset it.
                </p>

            </header>

            {/* Register Form */}
            <Form
                initialValues={initialValues}
                handleSubmit={handleSubmit}
                validationSchema={forgotPasswordSchema}
                className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-xl"
            >

                <div className="space-y-4 mb-4">

                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="you@domain.com"
                        icon={Mail}
                    />

                </div>


                {/* Reset Password Button */}
                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                >
                    <UserPlus size={17} />
                    {isLoading ? "Sending Verification Code..." : "Send Verification Code"}


                </Button>


                {/* Sign In */}
                <p className="text-center text-xs text-text-secondary mt-8">

                    <Link
                        to="/login"
                        className="text-text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                        Back to Sign In
                        <ArrowLeft size={13} />
                    </Link>
                </p>

            </Form>

        </main>
    );
}
