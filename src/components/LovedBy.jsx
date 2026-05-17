import React from 'react'
import star from '../../public/images/star.png'

const Card = ({ rating, text, name, role }) => {
  return (
    <div className="p-6 rounded-xl shadow-md w-96 flex flex-col gap-4 hover:shadow-lg transition">

      {/* ⭐ Stars (image based) */}
      <div className="flex gap-1">
        {[...Array(rating)].map((_, i) => (
          <img
            key={i}
            src="/images/star.png"   // 👈 public folder se
            alt="star"
            className="w-5 h-5"
          />
        ))}
      </div>

      {/* 💬 Quote */}
      <p className="text-[#6B7280]">
        "{text}"
      </p>

      {/* 👤 Profile */}
      <div className="flex items-center gap-3 mt-3">
        
        {/* Avatar */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white font-bold">
          {name.slice(0,2).toUpperCase()}
        </div>

        {/* Name + Role */}
        <div>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-[#6B7280]">{role}</p>
        </div>

      </div>

    </div>
  );
};

const LovedBy = () => {
  return (
    <div className='flex flex-col items-center mt-20 gap-6'>

      {/* Heading */}
      <h1 className='text-4xl font-bold'>Loved by creators</h1>

      {/* Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 mt-6'>

        <Card 
          rating={4}
          text="LyricLab transformed how I collaborate. Writing with my co-writer across the country feels seamless."
          name="Maya Chen"
          role="Singer-Songwriter"
        />

        <Card 
          rating={5}
          text="This platform made songwriting so easy and fun."
          name="John Doe"
          role="Music Producer"
        />

        <Card 
          rating={4}
          text="Collaboration is smooth and fast now."
          name="Alex Ray"
          role="Lyricist"
        />

      </div>

    </div>
  )
}

export default LovedBy