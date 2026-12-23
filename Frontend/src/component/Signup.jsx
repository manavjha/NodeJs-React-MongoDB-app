import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { BACKEND_URL } from "../utils/utils";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const name = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (!name || !email.trim() || !password) {
      setErrorMessage("Please complete all fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(`${BACKEND_URL}/users/signup`, {
        name,
        email: email.trim(),
        password,
      });

      toast.success(response.data.message);
      navigate("/login");
    } catch (error) {
      const message = error.response?.data?.message || "Unable to create your account.";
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
          <h5 className="text-xl font-semibold text-heading mb-6">Sign up</h5>

          <div className="mb-4">
            <label htmlFor="firstName" className="block mb-2 text-sm font-medium text-heading">First name</label>
            <input id="firstName" type="text" autoComplete="given-name" value={firstName}
              onChange={(event) => setFirstName(event.target.value)} required
              className="w-full px-3 py-2.5 border rounded-base" placeholder="First name" />
          </div>

          <div className="mb-4">
            <label htmlFor="lastName" className="block mb-2 text-sm font-medium text-heading">Last name</label>
            <input id="lastName" type="text" autoComplete="family-name" value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              className="w-full px-3 py-2.5 border rounded-base" placeholder="Last name" />
          </div>

          <div className="mb-4">
            <label htmlFor="signupEmail" className="block mb-2 text-sm font-medium text-heading">Email</label>
            <input id="signupEmail" type="email" autoComplete="email" value={email}
              onChange={(event) => setEmail(event.target.value)} required
              className="w-full px-3 py-2.5 border rounded-base" placeholder="example@company.com" />
          </div>

          <div className="mb-4">
            <label htmlFor="signupPassword" className="block mb-2 text-sm font-medium text-heading">Password</label>
            <input id="signupPassword" type="password" autoComplete="new-password" minLength={8}
              value={password} onChange={(event) => setPassword(event.target.value)} required
              className="w-full px-3 py-2.5 border rounded-base" placeholder="At least 8 characters" />
          </div>

          {errorMessage && <p role="alert" className="mb-3 text-sm text-red-600">{errorMessage}</p>}

          <button disabled={isSubmitting} type="submit"
            className="w-full mb-3 px-4 py-2.5 rounded-base bg-blue-600 text-white disabled:opacity-60">
            {isSubmitting ? "Creating account..." : "Sign up"}
          </button>

          <div className="text-sm font-medium text-body">
            Already registered? <Link to="/login">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
