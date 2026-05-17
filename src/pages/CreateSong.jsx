import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateSong = () => {

  const navigate = useNavigate();

  const [songTitle, setSongTitle] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Pop");
  const [selectedMood, setSelectedMood] = useState("Happy");
  const [collaborator, setCollaborator] = useState("");

  const genres = [
    "Pop",
    "Rock",
    "R&B",
    "Hip-Hop",
    "Country",
    "Indie",
    "Electronic",
    "Jazz",
    "Folk",
    "Latin",
  ];

  const moods = [
    "Happy",
    "Melancholic",
    "Energetic",
    "Romantic",
    "Dark",
    "Uplifting",
    "Chill",
    "Nostalgic",
  ];

  // ✅ SAVE SONG + NAVIGATE

  const handleStartWriting = async () => {

    try {

      const response = await fetch(
        "http://localhost:4000/api/song/save",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            songTitle,

            // temporary empty values
            verse: "",
            chorus: "",
            bridge: "",
          }),

        }
      );

      const data = await response.json();

      console.log(data);

      // ✅ Go To Editor
      navigate("/postSongs");

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-[#FAFAFA] px-6 py-14">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}

        <div className="mb-10">

          <h1 className="text-5xl font-bold text-black">
            Create a New Song
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Set up your project and start writing.
          </p>

        </div>

        {/* Main Container */}

        <div className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100">

          {/* Song Title */}

          <div className="mb-10">

            <label className="text-lg font-semibold text-black block mb-3">
              Song Title
            </label>

            <input
              type="text"
              placeholder="Enter your song title..."
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-[#9A6CE5]"
            />

          </div>

          {/* Genre */}

          <div className="mb-10">

            <h2 className="text-lg font-semibold mb-4">
              Genre
            </h2>

            <div className="flex flex-wrap gap-3">

              {genres.map((genre) => (

                <button
                  type="button"
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-5 py-2 rounded-full border transition-all duration-200

                  ${
                    selectedGenre === genre
                      ? "bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white border-none"
                      : "bg-white text-gray-700 border-gray-300 hover:border-[#9A6CE5]"
                  }`}
                >
                  {genre}
                </button>

              ))}

            </div>

          </div>

          {/* Mood */}

          <div className="mb-10">

            <h2 className="text-lg font-semibold mb-4">
              Mood
            </h2>

            <div className="flex flex-wrap gap-3">

              {moods.map((mood) => (

                <button
                  type="button"
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={`px-5 py-2 rounded-full border transition-all duration-200

                  ${
                    selectedMood === mood
                      ? "bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white border-none"
                      : "bg-white text-gray-700 border-gray-300 hover:border-[#EC4699]"
                  }`}
                >
                  {mood}
                </button>

              ))}

            </div>

          </div>

          {/* Collaborators */}

          <div className="mb-10">

            <label className="text-lg font-semibold block mb-3">
              Invite Collaborators
            </label>

            <input
              type="email"
              placeholder="Enter email address"
              value={collaborator}
              onChange={(e) => setCollaborator(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-[#EC4699]"
            />

          </div>

          {/* Selected Preview */}

          <div className="flex flex-wrap gap-4 mb-10">

            <div className="bg-[#F3E8FF] text-[#7E22CE] px-4 py-2 rounded-full text-sm font-medium">
              Genre: {selectedGenre}
            </div>

            <div className="bg-[#FFE4F1] text-[#DB2777] px-4 py-2 rounded-full text-sm font-medium">
              Mood: {selectedMood}
            </div>

          </div>

          {/* Button */}

          <button
            onClick={handleStartWriting}
            className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Start Writing Lyrics
          </button>

        </div>

      </div>

    </div>

  );

};

export default CreateSong;