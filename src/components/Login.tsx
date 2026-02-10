import React, { useState } from "react";

interface Props {
  onForgot: () => void;
}

const Login: React.FC<Props> = ({ onForgot }) => {
  const savedUsername = localStorage.getItem("username");
  const savedPassword = localStorage.getItem("password");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = () => {
    if (username === savedUsername && password === savedPassword) {
      setError("");
      setSuccess(true);
    } else {
      setError("Invalid username or password");
      setSuccess(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div
        className={`bg-white p-8 rounded-2xl shadow-2xl w-80 transition-all duration-500
        ${error ? "animate-shake" : ""}
        ${success ? "scale-110" : ""}`}
      >
        <h2 className="text-2xl font-bold text-center text-purple-600 mb-6">
          Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="border rounded p-2 w-full mb-3 focus:ring-2 focus:ring-purple-400"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* PASSWORD FIELD WITH EYE ICON */}
        <div className="relative mb-3">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border rounded p-2 w-full pr-10 focus:ring-2 focus:ring-purple-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-2 animate-pulse">
            {error}
          </p>
        )}

        {success && (
          <p className="text-green-600 text-sm mb-2 animate-fadeIn">
            Login Successful 🎉
          </p>
        )}

        <button
          onClick={handleLogin}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white w-full py-2 rounded-lg hover:opacity-90 transition"
        >
          Login
        </button>

        <button
          onClick={onForgot}
          className="text-sm text-blue-700 mt-4 block mx-auto underline hover:text-purple-600 transition"
        >
          Forgot Password?
        </button>
      </div>
    </div>
  );
};

export default Login;
