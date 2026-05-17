import React from 'react'
import songicon from '../../public/images/songicon.png'
import pen from '../../public/images/pen.png'
import profile from '../../public/images/profile.png'
import { Link } from "react-router-dom";

// ✅ API Call
const generateLyrics = async () => {

  try {

    const response = await fetch(
      "http://localhost:4000/generate",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          mood: "happy",
          theme: "friendship",
        }),
      }
    );

    const data = await response.json();

    console.log(data);

  } catch (error) {

    console.log(error);

  }

};

// ✅ Card Component
const Card = ({ logo, title, desc }) => {

  return (

    <div className="p-5 rounded-xl shadow-md w-96 text-center flex flex-col items-center gap-3 hover:shadow-lg transition">

      <img src={logo} alt="" className="w-10 h-10" />

      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <p className="text-[#6B7280] text-sm">
        {desc}
      </p>

    </div>

  );
};

const MiddleSection = () => {

  // ✅ Check User
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (

    <div className='flex flex-col items-center pt-20 gap-5'>

      {/* 🔝 Top Section */}
      <button className='flex items-center gap-2 text-[#9A6CE5] rounded-lg bg-[#e2dee8] px-3 py-1'>
        <img src={songicon} alt="" className="w-5 h-5" />
        Collaborative songwriting, reimagined
      </button>

      {/* Heading */}
      <p className="text-black text-7xl font-semibold text-center">

        Write Songs{" "}

        <span className='bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] bg-clip-text text-transparent'>
          Together
        </span>

      </p>

      {/* Description */}
      <p className='text-[#6B7280] text-center'>

        The creative workspace where songwriters and lyricists collaborate
        <br />
        in real-time. Write lyrics, share melodies, and bring your songs to life.

      </p>

      {/* Buttons */}
      <div className='flex items-center gap-4'>

        {/* Start Writing */}
        <Link to={user ? "/create-song" : "/login"}>

          <button
            onClick={generateLyrics}
            className='flex items-center gap-2 bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white px-5 py-2 rounded-lg'
          >
           
            Start Writing
          </button>

        </Link>

        {/* Join */}
        <Link to={user ? "/join" : "/login"}>

          <button className='flex items-center gap-2 bg-[#FAFAFA] text-black px-5 py-2 rounded-lg'>
            Join Collaboration
          </button>

        </Link>
        <Link to={user ? "/MusicLibrary" : "/login"}>

          <button className='flex items-center gap-2 bg-[#FAFAFA] text-black px-5 py-2 rounded-lg'>
           Saved Music
          </button>

        </Link>

      </div>

      {/* Heading */}
      <div className='flex flex-col items-center gap-4 mt-10'>

        <h1 className='text-5xl font-bold'>
          Everything you need to
        </h1>

        <p className='text-[#6B7280] text-center'>
          Built by songwriters, for songwriters. Every feature is designed for the creative workflow.
        </p>

      </div>

      {/* Cards */}
      <div className='grid grid-cols-2 gap-8 mt-6'>

        <Card
          logo={pen}
          title="Lyrics Editor"
          desc="Write songs easily"
        />

        <Card
          logo={profile}
          title="Real-time Collaboration"
          desc="Write together in real-time. Track changes, highlight edits, and leave inline comments."
        />

        <Card
          logo={songicon}
          title="Music Ideas"
          desc="Upload melody demos, guitar riffs, or piano ideas. Listen and iterate together inside the project."
        />

        <Card
          logo={pen}
          title="Discussion & Tasks"
          desc="Chat with collaborators, assign tasks like 'Write Chorus', and keep your creative process organized."
        />

      </div>

    </div>
  )
}

export default MiddleSection