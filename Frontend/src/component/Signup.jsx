import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { BACKEND_URL } from '../utils/utils';

export default function Signup() {
    const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios(`${BACKEND_URL}/users/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: firstName + " " + lastName, email, password }),
      });

      if (response.ok) {
        // Signup successful, redirect to login page or show success message
        console.log("Signup successful");
      } else {      
        // Handle error response from the server
        const data = await response.json();
        setErrorMessage(data.message || "Signup failed");
      }
      toast.success(response.data.message);
      navigate("/login");
    } catch (error) {
      console.error("Error during signup:", error);
      setErrorMessage("An error occurred during signup");
    }
  };

  return (
    <div class="flex items-center justify-center min-h-screen bg-neutral-secondary-soft">
<div class="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
    <form action="#">
        <h5 class="text-xl font-semibold text-heading mb-6">Sign up </h5>
        <div class="mb-4">
            <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Username</label>
            <input type="email" id="email"  class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter username" required />
        </div>
        <div class="mb-4">
            <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Email</label>
            <input type="email" id="email"  class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="example@company.com" required />
        </div>
        <div>
            <label for="password" class="block mb-2.5 text-sm font-medium text-heading">Password</label>
            <input type="password" id="password"  class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="•••••••••" required />
        </div>
        <button onClick={handleSubmit} type="submit"  class="text-white bg-blue-600 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Sign up</button>
        <div class="text-sm font-medium text-body">Already Registered?  <Link to="/login">Login</Link></div>
    </form>
</div>
</div>
  )
}
