import React, { useState } from "react";
import logo from "../../public/images/logo.png";
import light from "../../public/images/light.png";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // ✅ Read user from localStorage (set during login)
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Logout — clear token + user, redirect
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      await fetch("http://localhost:4000/api/auth/logout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,  // ✅ send token in header
        },
      });
    } catch (error) {
      console.log(error);
    } finally {
      // ✅ Always clear client-side storage regardless of server response
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setOpen(false);
      navigate("/login");
    }
  };

  const firstLetter = user?.fullName?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="max-w-7xl mx-auto px-6 border-b border-gray-200 transition-all duration-300">
      <nav className="flex justify-between items-center py-3">

        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-6 h-6" />
          <p className="font-semibold">LyricLab</p>
        </div>

        <div className="flex items-center gap-4">
          <img src={light} alt="Light" className="w-5 h-5 cursor-pointer" />

          {user ? (
            <div className="relative">

              <div
                onClick={() => setOpen(!open)}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white flex items-center justify-center font-semibold cursor-pointer select-none"
              >
                {firstLetter}
              </div>

              {open && (
                <div className="absolute right-0 mt-3 bg-white shadow-lg border rounded-xl w-32 overflow-hidden z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}

            </div>
          ) : (
            <>
              <Link to="/login" className="hover:text-pink-500">
                Log in
              </Link>
              <Link to="/signup">
                <button className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white px-5 py-2 rounded-lg hover:opacity-90 transition">
                  Get Started
                </button>
              </Link>
            </>
          )}

        </div>
      </nav>
    </div>
  );
};

export default Navbar;