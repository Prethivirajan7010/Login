import React, { useState } from "react";

interface Props {
  onBack: () => void;
}

const ForgotPassword: React.FC<Props> = ({ onBack }) => {
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  const resetPassword = () => {
    localStorage.setItem("password", newPassword);
    setDone(true);

    setTimeout(() => {
      onBack();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-600">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-80 animate-fadeIn">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Reset Password
        </h2>

        {!done ? (
          <>
            <div className="relative mb-4">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                className="border rounded p-2 w-full pr-10 focus:ring-2 focus:ring-blue-400"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            <button
              onClick={resetPassword}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white w-full py-2 rounded-lg hover:opacity-90 transition"
            >
              Reset Password
            </button>
          </>
        ) : (
          <p className="text-green-600 text-center animate-pulse">
            Password Reset Successful ✅
          </p>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
