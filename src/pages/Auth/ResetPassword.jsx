import { Link } from "react-router-dom";

import {
    MailMinus ,
    ArrowLeft,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";

import Button from "../../components/Auth/Button";

import Identity_Verification from "../../assets/Identity_Verification.png";

export default function ResetPassword() {
    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10">

            {/* Header */}
            <header className="text-center mb-6 max-w-md w-full">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full border border-border-head bg-bg-heading text-text-heading text-xs font-medium">
                    <img
                        src={Identity_Verification}
                        alt=""
                        className="w-4 h-4 object-contain"
                    />
                    Identity Verification
                </div>

                <h1 className="text-3xl font-extrabold text-text-primary mb-2 tracking-tight">
                    Enter verification code
                </h1>

                <p className="text-sm leading-6 text-text-secondary">
                    We sent a 6-digit confirmation code to your email.
                    Enter it below to verify your identity.
                </p>

            </header>

            {/* Verification Card */}
            <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-xl">

                {/* Email Information */}
                <div className="flex items-center justify-between gap-3 mb-6">

                    <div className="flex items-center gap-2 text-sm text-text-secondary min-w-0">
                        <MailMinus size={16} className="text-text-heading" />
                        <span className="truncate">
                            alex@example.com
                        </span>
                    </div>

                    <Link
                        to="/forget-password"
                        type="button"
                        className="text-xs text-text-heading font-medium hover:underline whitespace-nowrap"
                    >
                        Change Email
                    </Link>

                </div>

                {/* OTP Inputs */}
                <div className="mb-6">

                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-3 text-center">
                        6-Digit Security Code
                    </label>

                    <div className="flex justify-between gap-2">

                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <input
                                key={item}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                placeholder="0"
                                className="w-full min-w-0 h-12 text-center text-lg font-bold bg-surface-secondary border border-border rounded-xl text-text-primary outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            />
                        ))}

                    </div>

                </div>

                {/* Verify Button */}
                <Link
                    to="/OTPVerification"
                    type="button"
                    className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                >
                    <ShieldCheck size={17} />
                    Verify & Continue
                    <ArrowRight size={13} />
                </Link>

                {/* Resend Code */}
                <p className="text-center text-xs text-text-secondary mt-6">
                    Didn't receive the code?{" "}
                    <button
                        type="button"
                        className="text-text-primary font-semibold hover:underline"
                    >
                        Resend in 00:59
                    </button>
                </p>

                {/* Back to Sign In */}
                <p className="text-center text-xs text-text-secondary mt-6">

                    <Link
                        to="/reset-password"
                        type="button"
                        className="text-text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                        <ArrowLeft size={13} />
                       Back to Request Code
                    </Link>

                </p>

            </div>

        </main>
    );
}
