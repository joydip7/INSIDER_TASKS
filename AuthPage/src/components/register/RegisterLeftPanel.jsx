export default function RegisterLeftPanel() {
  return (
    <div className="relative w-full md:w-1/2 flex-shrink-0 min-h-[400px]">
      <img
        src="/hero_bg.png"
        alt="Night desert dunes"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-center z-10">
        {/* Logo */}
        <div className="text-white text-2xl font-bold">
          AMU
        </div>

        <button className="text-white bg-transparent border border-white rounded-md px-4 py-2 text-sm font-medium hover:bg-white/10 transition-colors">
          Back to website
        </button>
      </div>

    </div>
  );
}
