import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../utils/utils";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${BACKEND_URL}/users/login`, {
        email: email.trim(),
        password,
      });

      // Session storage is a simple learning setup. For production, prefer
      // short-lived access tokens plus HttpOnly, Secure refresh-token cookies.
      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success(response.data.message);
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Unable to log in.";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-secondary-soft">
      <div className="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
        <form onSubmit={handleSubmit}>
          <h5 className="text-xl font-semibold text-heading mb-6">Sign in</h5>

          <div className="mb-4">
            <label htmlFor="loginEmail" className="block mb-2 text-sm font-medium text-heading">Your email</label>
            <input id="loginEmail" type="email" autoComplete="email" value={email}
              onChange={(event) => setEmail(event.target.value)} required
              className="w-full px-3 py-2.5 border rounded-base" placeholder="example@company.com" />
          </div>

          <div className="mb-4">
            <label htmlFor="loginPassword" className="block mb-2 text-sm font-medium text-heading">Your password</label>
            <input id="loginPassword" type="password" autoComplete="current-password" value={password}
              onChange={(event) => setPassword(event.target.value)} required
              className="w-full px-3 py-2.5 border rounded-base" placeholder="Your password" />
          </div>

          {errorMessage && <p role="alert" className="mb-3 text-sm text-red-600">{errorMessage}</p>}

          <button type="submit" disabled={isSubmitting}
            className="w-full mt-2 mb-3 px-4 py-2.5 rounded-base bg-blue-600 text-white disabled:opacity-60">
            {isSubmitting ? "Signing in..." : "Login to your account"}
          </button>

          <div className="text-sm font-medium text-body">
            Not registered? <Link to="/signup">Sign up</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
