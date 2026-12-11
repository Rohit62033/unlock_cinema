
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import OtpForm from "./OtpForm";

import { closeAuthModal } from "@/store/uiSlice";

const AuthModal = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [step, setStep] = useState("login");
  const [formData, setFormData] = useState({});

  const { isAuthModalOpen } = useSelector(
    (state) => state.ui
  );

  // Protected route requested before authentication.
  const returnTo = location.state?.returnTo;

  // Reset modal state.
  const resetModal = () => {
    setStep("login");
    setFormData({});
  };

  // User closes the authentication modal.
  const handleClose = () => {
    dispatch(closeAuthModal());

    resetModal();

    // Remove the pending protected destination.
    // Stay on the current public page.
    if (returnTo) {
      navigate(
        {
          pathname: location.pathname,
          search: location.search,
          hash: location.hash,
        },
        {
          replace: true,
          state: null,
        }
      );
    }
  };

  // Login or OTP verification succeeded.
  const handleAuthSuccess = () => {
    dispatch(closeAuthModal());

    resetModal();

    // Navigate to the originally requested protected route.
    if (returnTo) {
      navigate(
        `${returnTo.pathname}${returnTo.search || ""}${returnTo.hash || ""}`,
        {
          replace: true,
          state: null,
        }
      );
    }
  };

  if (!isAuthModalOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/20 z-[51] flex justify-center items-center">
      <div className="bg-primary-bg w-full max-w-md rounded-xl p-6 shadow-sm mx-5">

        {step === "login" && (
          <LoginForm
            onRegister={() => setStep("register")}
            onSuccess={handleAuthSuccess}
            onClose={handleClose}
          />
        )}

        {step === "register" && (
          <RegisterForm
            setFormData={setFormData}
            onLogin={() => setStep("login")}
            onOtp={() => setStep("otp")}
            onClose={handleClose}
          />
        )}

        {step === "otp" && (
          <OtpForm
            formData={formData}
            onSuccess={handleAuthSuccess}
            onBack={() => setStep("register")}
            onClose={handleClose}
          />
        )}

      </div>
    </div>
  );
};

export default AuthModal;
