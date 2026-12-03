
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    MailMinus,
    ArrowLeft,
    ShieldCheckIcon,
    Lock,
    KeyRound,
} from "lucide-react";

import Input from "../../components/Auth/Input";
import Button from "../../components/Auth/Button";

import Password_Recovry from "../../assets/Password_Recovery.png";

export default function OTPVerification() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
                    Enter your 6-digit OTP code and choose a new secure
                    password for your vault.
                </p>

            </header>

            {/* Reset Password Card */}
            <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-xl">

                {/* Email Information */}
                <div className="flex items-center justify-between gap-3 mb-6">

                    <div className="flex items-center gap-2 text-sm text-text-secondary min-w-0">
                        <MailMinus size={16} className="text-text-heading" />

                        <span className="truncate">
                            alex@example.com
                        </span>
                    </div>

                    <div className="text-xs text-text-Verified_Email font-medium whitespace-nowrap flex items-center gap-1">
                        <ShieldCheckIcon size={16} />
                        Verified Email
                    </div>

                </div>

                {/* Password Inputs */}
                <div className="space-y-4">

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
                        name="confirmPassword"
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
                        type="button"
                        className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                    >
                        <KeyRound size={17} />
                        Reset Password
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

            </div>

        </main>
    );
}
