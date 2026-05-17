import React, { useState } from 'react'
import googleimg from '../../public/images/googleimg.png'
import { Link } from 'react-router-dom';
import logo from '../../public/images/logo.png'
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {

      const response = await fetch("http://localhost:4000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await response.json();

      if (response.status === 201) {
        toast.success(data.message);
        navigate("/login");   // ✅ Go login after signup
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-gray-400">
      <div className="bg-white p-8 rounded-xl w-[350px] border border-gray-300 flex flex-col gap-5">

        <h1 className="text-2xl font-bold text-center text-black flex justify-center items-center gap-2">
          <img src={logo} alt="" />
          LyricLab
        </h1>

        <div className="text-center text-black">
          <h2 className="text-xl font-semibold">Create your account</h2>
          <p className="text-sm">Start writing songs together</p>
        </div>

        <button className="bg-white text-black py-2 rounded-lg font-medium flex gap-2 justify-center items-center border border-gray-300">
          <img className='h-4' src={googleimg} alt="" />
          Continue with Google
        </button>

        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <hr className="flex-1 border-gray-300" />
          <span>or</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm">Full Name</label>
          <input
            type="text"
            placeholder="your name"
            className="bg-white p-2 rounded-md outline-none border border-gray-400"
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className='flex flex-col gap-1'>
          <label className="text-sm">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="bg-white p-2 rounded-md border border-gray-400 outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className='flex flex-col gap-1'>
          <label className="text-sm">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="bg-white p-2 rounded-md border border-gray-400 outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleSignup}
          className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] py-2 rounded-lg text-white"
        >
          Sign up
        </button>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-400 hover:underline">
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;