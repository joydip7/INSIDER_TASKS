export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-8 md:px-16 w-full z-20 relative text-sm font-medium">
      {/* Target Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
          <path d="M5.5 12L12 5.5l6.5 6.5-6.5 6.5z" />
          <path d="M12 5.5v13" stroke="white" strokeWidth="2" />
          <path d="M5.5 12h13" stroke="white" strokeWidth="2" />
        </svg>
        <span className="text-white text-xl font-bold tracking-tight">Picksell</span>
      </div>

      {/* Center Links (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-8 text-picksell-text opacity-70">
        <a href="#" className="hover:opacity-100 transition-opacity">Catalogue</a>
        <a href="#" className="opacity-100 relative group">
          Business
          <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-picksell-green"></span>
        </a>
        <a href="#" className="hover:opacity-100 transition-opacity">Shopping</a>
      </div>

      {/* Right side interactions */}
      <div className="hidden md:flex items-center gap-4">
        <button className="text-white border border-white/20 rounded-lg px-6 py-2.5 hover:bg-white/10 transition">
          Sign in
        </button>
        <button className="text-white border border-white/20 rounded-lg px-6 py-2.5 hover:bg-white/10 transition">
          Get Started
        </button>
        
        <div className="flex items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition ml-4">
          <span>English</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </nav>
  );
}
