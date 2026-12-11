
import { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
import toast from "react-hot-toast";
import * as YUP from "yup";


import {
    User,
    Mail,
    Lock,
    UserPlus,
    ArrowRight,
} from "lucide-react";

import Input from "../../components/Auth/Input";
import Form from "../../components/Auth/Form";
import Button from "../../components/Auth/Button";

import img from "../../assets/SVG.png";
import Checkbox from "../../components/Auth/Checkbox";
import { signup } from "../../services/authService";
export default function Register() {

    // Password Visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate ();

    // Initial Values
    const initialValues = {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        acceptedTerms: false,
    };

    // Handle Register
    const handleRegister = async (values) => {

        try {
            if (values.password !== values.confirmPassword) {
                toast.error("Passwords do not match.");
                console.log("Passwords do not match.");
                return;
            } else {
                const response = await signup({
                    name: values.fullName,
                    email: values.email,
                    password: values.password,
                    confirmPassword: values.confirmPassword,
                });

                toast.success("Account created successfully!")
                console.log(response.data);
                navigate("/OTPVerification", {
                    state: {
                        email: values.email,
                        from: "register",
                    },
                });


            }
        } catch (error) {
            toast.error("Failed to create account.");
            console.log("Status:", error.response?.status);
            console.log("Backend Message:", error.response?.data);
        }

    };

    // Validation Schema
    const registerSchema = YUP.object({
        fullName: YUP.string()
            .required("Full name is required"),

        email: YUP.string()
            .email("Invalid email address")
            .required("Email is required"),

        password: YUP.string()
            .min(8, "Password must be at least 8 characters")
            .required("Password is required"),

        confirmPassword: YUP.string()
            .oneOf([YUP.ref("password")], "Passwords do not match")
            .required("Confirm password is required"),

        acceptedTerms: YUP.boolean()
            .oneOf([true], "You must accept the terms"),
    });

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10">

            {/* Header */}
            <header className="text-center mb-6 max-w-md w-full">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full border border-border-head bg-bg-heading text-text-heading text-xs font-medium">
                    <img src={img} alt="" className="w-4 h-4 object-contain" />
                    Free Vault Account
                </div>

                <h1 className="text-3xl font-extrabold text-text-primary mb-2 tracking-tight">
                    Create your account
                </h1>

                <p className="text-sm leading-6 text-text-secondary">
                    Join LinkVault to store, tag, and organize all your essential
                    bookmarks in one secure vault.
                </p>

            </header>

            {/* Register Form */}
            <Form
                initialValues={initialValues}
                handleSubmit={handleRegister}
                validationSchema={registerSchema}
                className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-xl"
            >

                <div className="space-y-4">

                    {/* Full Name */}
                    <Input
                        label="Full Name"
                        name="fullName"
                        placeholder="Sarah Connor"
                        icon={User}
                    />

                    {/* Email */}
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="you@domain.com"
                        icon={Mail}
                    />

                    {/* Password */}
                    <Input
                        label="Password"
                        name="password"
                        placeholder="At least 8 characters"
                        icon={Lock}
                        showToggle
                        showPassword={showPassword}
                        onToggleVisibility={() =>
                            setShowPassword(!showPassword)
                        }
                    />

                    {/* Confirm Password */}
                    <Input
                        label="Confirm Password"
                        name="confirmPassword"
                        placeholder="Repeat your password"
                        icon={Lock}
                        showToggle
                        showPassword={showConfirmPassword}
                        onToggleVisibility={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                    />

                </div>

                {/* Terms */}

                <Checkbox name="acceptedTerms">

                    I agree to LinkVault's{" "}

                    <Link
                        to="/terms"
                        className="text-text-primary underline underline-offset-2"
                    >
                        Terms of Service
                    </Link>

                    {" "}and{" "}

                    <Link
                        to="/privacy"
                        className="text-text-primary underline underline-offset-2"
                    >
                        Privacy Policy
                    </Link>.

                </Checkbox>

                {/* Create Account */}
                <Button
                    type="submit"
                    className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                >
                    <UserPlus size={17} />
                    Create Account
                </Button>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                    <div className="h-px bg-border flex-1" />

                    <span className="text-xs text-text-secondary whitespace-nowrap">
                        OR SIGN UP WITH
                    </span>

                    <div className="h-px bg-border flex-1" />
                </div>

                {/* Social Buttons */}
                <div className="grid grid-cols-2 gap-3">

                    <Button
                        type="button"
                        className="h-10 bg-surface-secondary hover:bg-badge rounded-xl flex items-center justify-center gap-2 text-xs text-text-primary transition-colors"
                    >
                        <span className="font-bold text-base text-blue-500">
                            G
                        </span>
                        Google
                    </Button>

                    <Button
                        type="button"
                        className="h-10 bg-surface-secondary hover:bg-badge rounded-xl flex items-center justify-center gap-2 text-xs text-text-primary transition-colors"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="17"
                            height="17"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                        </svg>
                        GitHub
                    </Button>

                </div>

                {/* Sign In */}
                <p className="text-center text-xs text-text-secondary mt-8">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                        Sign In
                        <ArrowRight size={13} />
                    </Link>
                </p>

            </Form>

        </main>
    );
}
