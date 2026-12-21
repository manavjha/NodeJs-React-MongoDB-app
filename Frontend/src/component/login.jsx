import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../utils/utils";

export default function Login() {
const [email, setEmail] = React.useState('');
const [password, setPassword] = React.useState('');

const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios(`${BACKEND_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        data: { email, password },
      });

      if (response.status === 200) {
        // Login successful, redirect to home page or show success message
        console.log("Login successful");
        toast.success(response.data.message);
      } else {      
        // Handle error response from the server
        const data = response.data;
        console.error(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Error during login:", error);
    }
  };


  return (
<div class="flex items-center justify-center min-h-screen bg-neutral-secondary-soft">
<div class="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
    <form action="#">
        <h5 class="text-xl font-semibold text-heading mb-6">Sign in </h5>
        <div class="mb-4">
            <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Your email</label>
            <input type="email" id="email"  class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="example@company.com" required />
        </div>
        <div>
            <label for="password" class="block mb-2.5 text-sm font-medium text-heading">Your password</label>
            <input type="password" id="password"  class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="•••••••••" required />
        </div>
        <button type="submit" onClick={handlesubmit} class="text-white bg-blue-600 mt-4 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Login to your account</button>
        <div class="text-sm font-medium text-body">Not registered? <Link to="/signup">Signup</Link></div>
    </form>
</div>
</div>

  )
}
