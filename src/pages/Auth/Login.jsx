
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as YUP from "yup";

import {
    User,
    Mail,
    Lock,
    UserPlus,
    ArrowRight,
} from "lucide-react";

import { login } from "../../services/authService"

import Input from "../../components/Auth/Input";
import Form from "../../components/Auth/Form";
import Button from "../../components/Auth/Button";

import sign from "../../assets/sign.png";
import Checkbox from "../../components/Auth/Checkbox";
import toast from "react-hot-toast";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate= useNavigate();


    const initialValues = {
        email: "",
        password: "",
        rememberMe: false,
    };


    const handleLogin = async (values) => {
        if(isLoading)return
        try {
            setIsLoading(true)
            const response = await login({
                email: values.email,
                password: values.password,
            });

            console.log("Login Response:", response.data);
            const {accessToken} =response.data;
            if(!accessToken){
                toast.error("Access token was not returned")
            }

            localStorage.setItem("accessToken", accessToken);
            toast.success("login successfull")
            navigate("/home")


        } catch (error) {
            const message = error.response?.data?.message;

            toast.error(message || "Login failed.");

            console.error(
                "Login Error:",
                error.response?.data || error
            );
        }finally{
            setIsLoading(false);
        }
    };



    const loginSchema = YUP.object({
        email: YUP.string()
            .email("Invalid email address")
            .required("Email is required"),

        password: YUP.string()
            .required("Password is required"),

        rememberMe: YUP.boolean(),
    });

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10">

            {/* Header */}
            <header className="text-center mb-6 max-w-md w-full">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full border border-border-head bg-bg-heading text-text-heading text-xs font-medium">
                    <img src={sign} alt="" className="w-4 h-4 object-contain" />
                    Secure Sign In
                </div>

                <h1 className="text-3xl font-extrabold text-text-primary mb-2 tracking-tight">
                    Welcome back
                </h1>

                <p className="text-sm leading-6 text-text-secondary">
                    Sign in to your LinkVault account to access your saved links
                    and collections.
                </p>

            </header>

            {/* Register Form */}
            <Form
                initialValues={initialValues}
                validationSchema={loginSchema}
                handleSubmit={handleLogin}
                className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-xl"
            >

                <div className="space-y-4">

                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="you@domain.com"
                        icon={Mail}
                    />

                    <Input
                        label="Password"
                        link="/forget-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="At least 8 characters"
                        icon={Lock}
                        showToggle
                        showPassword={showPassword}
                        onToggleVisibility={() => setShowPassword(!showPassword)}
                    />

                </div>

                {/* Terms */}
                {/* <div className="mt-4 mb-4">
                    <label className="flex items-start gap-2 text-xs text-text-secondary cursor-pointer">

                        <Field
                            type="checkbox"
                            name="acceptedTerms"
                            className="mt-0.5 w-4 h-4 shrink-0 accent-blue-500 cursor-pointer"
                        />

                        <span>
                            Remember me on this device
                        </span>

                    </label>
                </div> */}
                <Checkbox name="rememberMe">
                    <span >
                        Remember me on this device
                    </span>
                </Checkbox>

                {/* Create Account */}
                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                >
                    <UserPlus size={17} />
                    {isLoading?"Signing in... ":"Sign In"}
                </Button>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                    <div className="h-px bg-border flex-1" />
                    <span className="text-xs text-text-secondary whitespace-nowrap">
                        OR CONTINUE WITH
                    </span>
                    <div className="h-px bg-border flex-1" />
                </div>

                {/* Social Buttons */}
                <div className="grid grid-cols-2 gap-3">

                    <Button
                        type="button"
                        className="h-10 bg-surface-secondary hover:bg-badge rounded-xl flex items-center justify-center gap-2 text-xs text-text-primary transition-colors"
                    >
                        <span className="font-bold text-base text-blue-500">G</span>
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
                    Don't have an account? {" "}
                    <Link
                        to="/"
                        className="text-text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                        Create one now
                        <ArrowRight size={13} />
                    </Link>
                </p>

            </Form>

        </main>
    );

}