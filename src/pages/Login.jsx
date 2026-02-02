import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    navigate("/");
  };

  return (
    <div className="login-page">
      <h2>Smart Water Meter</h2>
      <p>Login to your account</p>

      <input placeholder="Email" />
      <input placeholder="Password" type="password" />

      <button onClick={handleLogin}>Login</button>
      <p className="register">New user? Register</p>
    </div>
  );
}
