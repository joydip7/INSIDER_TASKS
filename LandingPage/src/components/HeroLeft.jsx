export default function HeroLeft() {
  return (
    <div className="z-10 max-w-xl text-left mt-10 md:mt-0 px-8 md:px-16 pt-8 md:pt-16">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] text-white tracking-tight mb-6">
        The hassle-free platform <br className="hidden md:block" />
        to sell globally for less
      </h1>
      
      <p className="text-lg md:text-xl text-picksell-text opacity-90 mb-10 leading-relaxed font-medium">
        Connect your bank account and <br className="hidden md:block" />
        start selling to the world today!
      </p>
      
      <div className="flex flex-col sm:flex-row gap-5">
        <button className="bg-picksell-yellow hover:bg-[#ebd056] text-[#2b2a3a] font-semibold text-lg py-3.5 px-8 rounded-lg shadow-md transition-colors">
          Get Started
        </button>
        <button className="bg-transparent hover:bg-white/5 border border-white/30 text-white font-medium text-lg py-3.5 px-8 rounded-lg transition-colors">
          Book a demo
        </button>
      </div>
    </div>
  );
}
