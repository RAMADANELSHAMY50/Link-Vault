
import { Link } from "react-router-dom";
import { Field } from "formik";
import {
    Mail,
    Lock,
    UserPlus,
    ArrowLeft,
} from "lucide-react";

import Input from "../../components/Auth/Input";
import Form from "../../components/Auth/Form";
import Button from "../../components/Auth/Button";

import Password_Recovery from "../../assets/password Recovery.png";

export default function ForgetPassword() {


    const initialValues = {
        email: "",
    };

    const handleSubmit = (values) => {
        console.log(values);
    };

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
                    send you a 6-digit verification code to reset it.
                </p>

            </header>

            {/* Register Form */}
            <Form
                initialValues={initialValues}
                handleSubmit={handleSubmit}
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
                    className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                >
                        <UserPlus size={17} />
                    <Link to="/reset-password" className="">
                        Send Verification Code
                    </Link>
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
