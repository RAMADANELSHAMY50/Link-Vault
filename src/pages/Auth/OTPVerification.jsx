import { Link, useNavigate } from "react-router-dom";

import {
    MailMinus,
    ArrowLeft,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";

import { useLocation } from "react-router-dom";


import Identity_Verification from "../../assets/Identity_Verification.png";
import { useEffect, useRef, useState } from "react";
import { verifyOTP, resendOTP } from "../../services/authService"
import toast from "react-hot-toast";

export default function OTPVerification() {
    const location = useLocation();
    const email = location.state?.email;
    const from = location.state?.from;
    const navigate = useNavigate();

    const [otp, setOtp] = useState(["", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [isBlocked, setIsBlocked] = useState(false);
    const [remainingTime, setRemainingTime] = useState(0);
    const [remainingAttempts, setRemainingAttempts] = useState(5);
    const inputRefs = useRef([]);

    const otpCode = otp.join("");
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    const handleOTPChange = (value, index) => {

        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];

        newOtp[index] = value.slice(-1);

        setOtp(newOtp);

        if (value && index < 3) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleOTPKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleVerifyOTP = async () => {
        if (!email) {
            toast.error("Email is missing. Please register again.");
            return;
        }

        if (otpCode.length !== 4) {
            toast.error("Please enter the 4-digit verification code.");
            return;
        }


        if (isLoading) return;

        try {
            setIsLoading(true);

            const response = await verifyOTP({
                email: email,
                otp: otpCode,
            });

            toast.success(response.data.message);

            if (from === "forgot-password") {
                navigate("/reset-password", {
                    state: {
                        email: email,
                        otp: otpCode,
                    },
                });
            } else {
                navigate("/login");
            }

        } catch (error) {

            const message = error.response?.data?.message;

            toast.error(message || "OTP verification failed.");

            console.error("Verify OTP Error:", error.response?.data || error);

        } finally {
            setIsLoading(false);
        }
    };

    const handleResendOTP = async () => {

        if (!email) {
            toast.error("Email is missing.");
            return;
        }

        if (isResending || isBlocked) return;

        try {
            setIsResending(true);

            const response = await resendOTP({
                email: email,
            });

            toast.success(response.data.message);

            const attempts = response.data.remainingAttempts;

            setRemainingAttempts(attempts);

            // Clear old OTP
            setOtp(["", "", "", ""]);

            // Start 60-minute countdown after the last attempt
            if (attempts === 0) {
                setIsBlocked(true);
                setRemainingTime(60 * 60);
            }

            console.log("Resend OTP Response:", response.data);

        } catch (error) {

            if (error.response?.status === 429) {

                setIsBlocked(true);
                setRemainingTime(60 * 60);

                toast.error(error.response.data.message);

                return;
            }

            const message = error.response?.data?.message;

            toast.error(message || "Failed to resend OTP.");

            console.error("Resend OTP Error:", error.response?.data || error);

        } finally {
            setIsResending(false);
        }
    };


    useEffect(() => {

        if (!isBlocked || remainingTime <= 0) {
            return;
        }

        const timer = setInterval(() => {
            setRemainingTime((prevTime) => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);

    }, [isBlocked, remainingTime]);

    useEffect(() => {

        if (remainingTime === 0 && isBlocked) {
            setIsBlocked(false);
            setRemainingAttempts(5);
        }

    }, [remainingTime, isBlocked]);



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
                    We sent a 4-digit confirmation code to your email.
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
                            {email || "not found email"}
                        </span>
                    </div>

                    <Link
                        to={from === "forgot-password" ? "/forget-password" : "/"}
                        type="button"
                        className="text-xs text-text-heading font-medium hover:underline whitespace-nowrap"
                    >
                        Change Email
                    </Link>

                </div>

                {/* OTP Inputs */}
                <div className="mb-6">

                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-3 text-center">
                        4-Digit Security Code
                    </label>

                    <div className="flex justify-between gap-2">

                        {[1, 2, 3, 4].map((item, index) => (
                            <input
                                key={item}
                                ref={(element) => (inputRefs.current[index] = element)}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={otp[index]}
                                onChange={(e) => handleOTPChange(e.target.value, index)}
                                onKeyDown={(e) => handleOTPKeyDown(e, index)}
                                placeholder="0"
                                className="w-full min-w-0 h-12 text-center text-lg font-bold bg-surface-secondary border border-border rounded-xl text-text-primary outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            />
                        ))}

                    </div>

                </div>

                {/* Verify Button */}
                <button
                    type="button"
                    onClick={handleVerifyOTP}
                    disabled={isLoading}
                    className="w-full h-11 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ShieldCheck size={17} />

                    {isLoading ? "Verifying..." : "Verify & Continue"}

                    {!isLoading && <ArrowRight size={13} />}
                </button>

                {/* Resend Code */}

                <div className="text-center mt-6">

                    <p className="text-xs text-text-secondary">
                        Didn't receive the code?
                    </p>

                    {isBlocked && remainingTime > 0 && (
                        <p className="text-xs text-red-400 mt-2">
                            Try again in{" "}
                            {String(minutes).padStart(2, "0")}:
                            {String(seconds).padStart(2, "0")}
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={handleResendOTP}
                        disabled={isResending || isBlocked}
                        className="text-text-primary font-semibold hover:underline disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    >
                        {isResending
                            ? "Sending..."
                            : isBlocked
                                ? "Resend unavailable"
                                : "Resend Code"}
                    </button>

                    {isBlocked ? (
                        <p className="text-xs text-red-400 mt-2">
                            All resend attempts used.
                        </p>
                    ) : (
                        <p className="text-xs text-text-secondary mt-2">
                            {remainingAttempts} resend attempts remaining
                        </p>
                    )}

                </div>


                {/* Back to Sign In */}
                <p className="text-center text-xs text-text-secondary mt-6">

                    <Link
                        to={from === "forgot-password" ? "/forget-password" : "/"}
                        className="text-text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                        <ArrowLeft size={13} />
                        {from === "forgot-password" ? "Back to Request Code" : "Back to Register"}
                    </Link>

                </p>

            </div>

        </main>
    );
}
