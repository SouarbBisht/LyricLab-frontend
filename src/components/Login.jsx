import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import googleimg from '../../public/images/googleimg.png'
import logo from '../../public/images/logo.png'
import toast from 'react-hot-toast';

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {

      const response = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.status === 200) {
        toast.success(data.message);

        // ✅ Store token and user for later use
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        navigate("/create-song");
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
      <div className="bg-white p-8 rounded-xl w-[350px] flex flex-col gap-5 border border-gray-300 shadow-lg">

        <h1 className="text-2xl font-bold text-center text-black flex justify-center items-center gap-2">
          <img src={logo} alt="" className="w-8 h-8" />
          LyricLab
        </h1>

        <div className="text-center text-black">
          <h2 className="text-xl font-semibold">Welcome back</h2>
          <p className="text-sm text-gray-500">Sign in to your workspace</p>
        </div>

        <button className="bg-white border border-gray-300 text-black py-2 rounded-lg font-medium flex gap-2 justify-center items-center hover:bg-gray-50 transition">
          <img className='h-4' src={googleimg} alt="" />
          Continue with Google
        </button>

        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <hr className="flex-1 border-gray-300" />
          <span>or</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-black">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="bg-white p-3 rounded-md outline-none border border-gray-300 focus:border-[#9A6CE5]"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-black">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="bg-white p-3 rounded-md outline-none border border-gray-300 focus:border-[#EC4699]"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] py-3 rounded-lg text-white font-semibold hover:scale-[1.02] transition-all"
        >
          Sign in
        </button>

        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/signup" className="text-pink-500 hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;