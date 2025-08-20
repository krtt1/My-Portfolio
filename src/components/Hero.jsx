import React from 'react'
import HeroVideo from '../assets/g.mp4'

const Hero = () => {
  return (
    <div className='bg-black text-white text-center py-16'>
        <video
          src={HeroVideo}
          alt="Hero Video"
          className='mx-auto mb-8 w-48 h-48 rounded-full object-cover transform transition-transform duration-300 hover:scale-105'
          autoPlay
          loop
          muted
        />
        <h1 className='text-4xl font-bold'>
            I'm {" "}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Kittitad Srimoon</span>
            , Web Application Developer
        </h1>
        <p className='mt-4 text-lg text-gray-300'>Learning web development with a focus on front-end and back-end technologies like HTML, CSS, JavaScript, and Node.js.
        </p>
        <div className='mt-8 space-x-4'>
            <button
            className='bg-gradient-to-r from-green-400 to-blue-500 text-white
            transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>Contact With Me</button>
            <button
            className='bg-gradient-to-r from-pink-500 to-yellow-500 text-white
            transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>Resume</button>
        </div>

    </div>
  )
}

export default Hero
