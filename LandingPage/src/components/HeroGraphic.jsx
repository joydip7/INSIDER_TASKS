export default function HeroGraphic() {
  return (
    <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center flex-shrink-0 z-10 hidden sm:flex">
      
      {/* Bottom Green Layer */}
      <div 
        className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] bg-picksell-green rounded-[30px] md:rounded-[40px] shadow-2xl"
        style={{ transform: 'rotate(25deg) translate(20px, 30px)' }}
      ></div>

      {/* Middle Red Layer */}
      <div 
        className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] bg-picksell-red rounded-[30px] md:rounded-[40px] shadow-2xl"
        style={{ transform: 'rotate(-25deg) translate(-20px, -10px)' }}
      ></div>

      {/* Top Yellow Layer (The Face) */}
      <div 
        className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] bg-picksell-yellow rounded-[30px] md:rounded-[40px] shadow-lg flex items-center justify-center gap-12 md:gap-16 pb-12"
        style={{ transform: 'rotate(-8deg)' }}
      >
        {/* Left Eye */}
        <div className="w-[18px] h-[32px] md:w-[22px] md:h-[40px] bg-picksell-bg rounded-full shadow-inner transform rotate-[8deg]"></div>
        {/* Right Eye */}
        <div className="w-[18px] h-[32px] md:w-[22px] md:h-[40px] bg-picksell-bg rounded-full shadow-inner transform rotate-[8deg]"></div>
      </div>
      
    </div>
  );
}
