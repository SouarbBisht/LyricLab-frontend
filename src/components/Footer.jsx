import React from 'react'
import logo from '../../public/images/logo.png'

const Footer = () => {
  return (
    <div className='bg-white text-gray-400 mt-20 py-10 px-6 flex flex-col items-center gap-4'>

      {/* Logo / Name */}
      <h2 className='text-2xl font-bold text-black flex gap-2'> <img src={logo} alt="" /> LyricLab</h2>

      {/* Tagline */}
      <p className='text-gray-400 text-center'>
        The collaborative songwriting workspace.
      </p>

      {/* Links */}
      <div className='flex gap-6 mt-4 text-sm'>
        <p className='cursor-pointer hover:text-pink-400'>About</p>
        <p className='cursor-pointer hover:text-pink-400'>Contact</p>
        <p className='cursor-pointer hover:text-pink-400'>Privacy</p>
      </div>

      {/* Bottom line */}
      <p className='text-gray-500 text-sm mt-4'>
        © 2026 LyricLab
      </p>

    </div>
  )
}

export default Footer