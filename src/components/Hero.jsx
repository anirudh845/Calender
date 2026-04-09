import React from 'react'

const Hero = () => {
  return (
    <div className="relative w-full lg:w-1/2 h-62.5 lg:h-screen overflow-hidden rounded-2xl shadow-lg">
      
      
      <img 
        src="https://c4.wallpaperflare.com/wallpaper/141/523/813/beautiful-nature-landscape-mountains-forest-lake-clouds-sunset-wallpaper-preview.jpg" 
        alt="Calendar Banner"
        className="w-full h-full object-cover"
      />

      
      <div className="absolute inset-0 bg-black/40"></div>

      
      <div className="absolute bottom-4 left-4 text-white">
        <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
          2026 <br /> January
        </h1>
      </div>

    </div>
  )
}

export default Hero