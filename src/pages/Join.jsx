import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import CollabRoom from "./CollabRoom";

const Join = () => {

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [music, setMusic] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null); // ✅ clicked song

  const fetchMusic = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) { toast.error("You are not logged in"); return; }

      const response = await fetch("http://localhost:4000/api/music/all", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.status === 200 && Array.isArray(data)) {
        setMusic(data);
      } else {
        toast.error(data.message || "Failed to load music");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    fetchMusic();
  }, []);

  const filteredSongs = music.filter((song) =>
    song.songTitle?.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ If a song is selected, show collab room
  if (selectedSong) {
    return (
      <CollabRoom
        song={selectedSong}
        onClose={() => setSelectedSong(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white px-6 py-10 flex flex-col items-center">
      <div className="w-full max-w-5xl flex flex-col gap-8">

        <input
          type="text"
          placeholder="Search songs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg outline-none"
        />

        <div className="flex gap-6 font-medium">
          <p
            onClick={() => setActiveTab("all")}
            className={`cursor-pointer ${activeTab === "all" ? "text-black font-bold" : "text-gray-500"}`}
          >
            All Songs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredSongs.length > 0 ? (
            filteredSongs.map((song) => (
              <div
                key={song._id}
                onClick={() => setSelectedSong(song)} // ✅ open collab room
                className="p-5 border border-gray-200 rounded-xl hover:shadow-md transition cursor-pointer"
              >
                <h2 className="text-lg font-semibold">{song.songTitle}</h2>
                <p className="text-sm text-gray-500 mt-3 line-clamp-2">{song.verse}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                    Verse · Chorus · Bridge
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 col-span-3 text-center">No results found</p>
          )}
        </div>

      </div>
    </div>
  );
};

export default Join;