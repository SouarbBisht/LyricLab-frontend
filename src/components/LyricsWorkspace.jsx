import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const LyricsWorkspace = () => {

  const navigate = useNavigate();

  const [songTitle, setSongTitle] = useState("");
  const [verse, setVerse] = useState("");
  const [chorus, setChorus] = useState("");
  const [bridge, setBridge] = useState("");

  // ✅ POST MUSIC
  const handlePostSong = async () => {
    try {
      const token = localStorage.getItem("token"); // ✅ get token

      const response = await fetch("http://localhost:4000/api/music/save", { // ✅ correct url
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,  // ✅ auth header
        },
        body: JSON.stringify({ songTitle, verse, chorus, bridge }),
      });

      const data = await response.json();

      if (response.status === 201) {
        toast.success(data.message);

        setSongTitle("");
        setVerse("");
        setChorus("");
        setBridge("");

        navigate("/MusicLibrary");  // ✅ fix route (was "/MusicLibrary")

      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] px-6 py-14">
      <div className="max-w-6xl mx-auto">

        <div className="mb-10">
          <h1 className="text-5xl font-bold text-black">Write Your Song</h1>
          <p className="text-gray-500 mt-3 text-lg">Create lyrics, collaborate, and publish your ideas.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100">

          <div className="mb-10">
            <label className="text-2xl font-semibold text-black block mb-4">Song Title</label>
            <input
              type="text"
              placeholder="Enter your song title..."
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl px-6 py-5 text-lg outline-none focus:border-[#9A6CE5]"
            />
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#9A6CE5] mb-4">Verse</h2>
            <textarea
              placeholder="Write your verse here..."
              value={verse}
              onChange={(e) => setVerse(e.target.value)}
              className="w-full h-72 border border-gray-200 rounded-3xl p-6 text-lg outline-none resize-none focus:border-[#9A6CE5] leading-8"
            />
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#EC4699] mb-4">Chorus</h2>
            <textarea
              placeholder="Write your chorus here..."
              value={chorus}
              onChange={(e) => setChorus(e.target.value)}
              className="w-full h-72 border border-gray-200 rounded-3xl p-6 text-lg outline-none resize-none focus:border-[#EC4699] leading-8"
            />
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-indigo-500 mb-4">Bridge</h2>
            <textarea
              placeholder="Write your bridge here..."
              value={bridge}
              onChange={(e) => setBridge(e.target.value)}
              className="w-full h-72 border border-gray-200 rounded-3xl p-6 text-lg outline-none resize-none focus:border-indigo-500 leading-8"
            />
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={handlePostSong}
              className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Post Song
            </button>
            <button className="border border-gray-300 px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300">
              Add Section
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LyricsWorkspace;