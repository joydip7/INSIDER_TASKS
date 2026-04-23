import Navbar from './components/Navbar';
import HeroLeft from './components/HeroLeft';
import HeroGraphic from './components/HeroGraphic';
import FeatureList from './components/FeatureList';

export default function PicksellPage() {
  return (
    <div className="min-h-screen bg-picksell-bg overflow-hidden relative flex flex-col font-sans">
      
      {/* Background Wavy Line SVG */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 flex items-center justify-center">
        <svg 
          viewBox="0 0 1440 600" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="absolute min-w-[150%] md:min-w-[110%] top-[40%] md:top-[15%] left-1/2 -translate-x-1/2"
        >
          <path 
            d="M-200 150 C 200 450, 600 550, 900 300 S 1400 50, 1600 200" 
            stroke="#4ecba6" 
            strokeWidth="3.5" 
            strokeLinecap="round"
          />
        </svg>
      </div>

      <Navbar />

      <main className="flex-1 flex flex-col justify-center">
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto w-full">
          <HeroLeft />
          <HeroGraphic />
        </div>

        <FeatureList />
      </main>

    </div>
  );
}
