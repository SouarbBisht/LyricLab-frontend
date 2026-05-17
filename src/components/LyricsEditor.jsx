import React, { useEffect, useState } from "react";

const Collab = () => {

  const [songs, setSongs] = useState([]);

  useEffect(() => {

    fetchSongs();

  }, []);

  const fetchSongs = async () => {

    try {

      const response = await fetch(
        "http://localhost:4000/api/song"
      );

      const data = await response.json();

      setSongs(data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-[#FAFAFA] px-6 py-14">

      {/* Heading */}

      <div className="text-center mb-14">

        <h1 className="text-5xl font-bold text-black">

          Collaboration Songs

        </h1>

        <p className="text-gray-500 mt-4 text-lg">

          Explore songs written by the community

        </p>

      </div>

      {/* Cards */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {songs.map((song) => (

          <div
            key={song._id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-7 border border-gray-100 hover:-translate-y-2"
          >

            {/* Title */}

            <div className="mb-6">

              <h2 className="text-3xl font-bold bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] bg-clip-text text-transparent">

                {song.songTitle}

              </h2>

            </div>

            {/* Verse */}

            <div className="mb-5">

              <h3 className="text-[#9A6CE5] font-semibold text-lg mb-2">

                Verse

              </h3>

              <p className="text-gray-600 whitespace-pre-line leading-7">

                {song.verse}

              </p>

            </div>

            {/* Chorus */}

            <div className="mb-5">

              <h3 className="text-[#EC4699] font-semibold text-lg mb-2">

                Chorus

              </h3>

              <p className="text-gray-600 whitespace-pre-line leading-7">

                {song.chorus}

              </p>

            </div>

            {/* Bridge */}

            <div>

              <h3 className="text-indigo-500 font-semibold text-lg mb-2">

                Bridge

              </h3>

              <p className="text-gray-600 whitespace-pre-line leading-7">

                {song.bridge}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default Collab;