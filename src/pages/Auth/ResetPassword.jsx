
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as YUP from "yup";

import Form from "../../components/Auth/Form";

import {
    MailMinus,
    ArrowLeft,
    ShieldCheckIcon,
    Lock,
    KeyRound,
} from "lucide-react";

import Input from "../../components/Auth/Input";
import Button from "../../components/Auth/Button";

import Password_Recovry from "../../assets/passwordRecovery.png";
import { resetPassword } from "../../services/authService";
import toast from "react-hot-toast";

export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const location = useLocation();
    const email = location.state?.email;
    const navigate = useNavigate();

    const [isLoading, setisLoading] = useState(false);

    const initialValues = {
        otp: "",
        newPassword: "",
        confirmNewPassword: "",
    };

    const handleReset = async (values) => {
        if (isLoading) return;

        if (!email) {
            toast.error("Email is missing. Please request a password reset again.");
            navigate("/forget-password");
            return;
        }

        try {
            setisLoading(true);

            const response = await resetPassword({
                email,
                otp: values.otp,
                newPassword: values.newPassword,
                confirmNewPassword: values.confirmNewPassword,
            });

            toast.success(
                response.data?.message || "Password reset successfully!"
            );

            navigate("/login");

        } catch (error) {
            const message = error.response?.data?.message;

            toast.error(message || "Failed to reset password.");

            console.error(
                "Reset Password Error:",
                error.response?.data || error
            );

        } finally {
            setisLoading(false);
        }
    };

    const resetPasswordSchema = YUP.object({
        otp: YUP.string()
            .matches(/^\d{4}$/, "OTP must be exactly 4 digits")
            .required("OTP is required"),


        newPassword: YUP.string()
            .min(8, "Password must be at least 8 characters")
            .matches(/[A-Z]/, "Must contain an uppercase letter")
            .matches(/[a-z]/, "Must contain a lowercase letter")
            .matches(/[0-9]/, "Must contain a number")
            .matches(/[@$!%*?&]/, "Must contain a special character")
            .required("New password is required"),

        confirmNewPassword: YUP.string()
            .oneOf([YUP.ref("newPassword")], "Passwords do not match")
            .required("Please confirm your password"),
    });

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10">

            {/* Header */}
            <header className="text-center mb-6 max-w-md w-full">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full border border-border-head bg-bg-heading text-text-heading text-xs font-medium">
                    <img
                        src={Password_Recovry}
                        alt=""
                        className="w-4 h-4 object-contain"
                    />
                    Security Verification
                </div>

                <h1 className="text-3xl font-extrabold text-text-primary mb-2 tracking-tight">
                    Reset Your Password
                </h1>

                <p className="text-sm leading-6 text-text-secondary">
                    Enter the 4-digit verification code sent to your email
                    and choose a new secure password for your vault.
                </p>

            </header>

            {/* Reset Password Card */}
            <Form
                initialValues={initialValues}
                handleSubmit={handleReset}
                validationSchema={resetPasswordSchema}
                className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-xl">

                {/* Email Information */}
                <div className="flex items-center justify-between gap-3 mb-6">

                    <div className="flex items-center gap-2 text-sm text-text-secondary min-w-0">
                        <MailMinus size={16} className="text-text-heading" />

                        <span className="truncate">
                            {email}
                        </span>
                    </div>

                    <div className="text-xs text-text-Verified_Email font-medium whitespace-nowrap flex items-center gap-1">
                        <ShieldCheckIcon size={16} />
                        Reset Code Sent
                    </div>

                </div>

                {/* Password Inputs */}
                <div className="space-y-4">

                    <Input
                        label="VERIFICATION CODE"
                        name="otp"
                        type="text"
                        placeholder="Enter your 4-digit code"
                        icon={KeyRound}
                    />

                    <Input
                        label="NEW PASSWORD"
                        name="newPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter new password"
                        icon={Lock}
                        showToggle
                        showPassword={showPassword}
                        onToggleVisibility={() =>
                            setShowPassword(!showPassword)
                        }
                    />

                    <Input
                        label="CONFIRM NEW PASSWORD"
                        name="confirmNewPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your new password"
                        icon={Lock}
                        showToggle
                        showPassword={showConfirmPassword}
                        onToggleVisibility={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                    />

                </div>

                {/* Reset Password Button */}
                <div className="mt-6">
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                    >
                        <KeyRound size={17} />
                        {isLoading ? "Resetting Password..." : "Reset Password"}
                    </Button>
                </div>

                {/* Back to Sign In */}
                <p className="text-center text-xs text-text-secondary mt-6">

                    <Link
                        to="/login"
                        className="text-text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                        <ArrowLeft size={13} />
                        Remember your credentials? Sign In
                    </Link>

                </p>

            </Form>

        </main>
    );
}
