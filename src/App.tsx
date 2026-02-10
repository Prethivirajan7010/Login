import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";

type Page = "register" | "login" | "forgot";

const App: React.FC = () => {
  const [page, setPage] = useState<Page>(
    localStorage.getItem("username") ? "login" : "register"
  );

  return (
    <>
      {page === "register" && <Register onRegister={() => setPage("login")} />}
      {page === "login" && <Login onForgot={() => setPage("forgot")} />}
      {page === "forgot" && <ForgotPassword onBack={() => setPage("login")} />}
    </>
  );
};

export default App;
