export default function FeatureItem({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-5 z-20">
      <div className="w-[80px] h-[80px] md:w-[90px] md:h-[90px] bg-white rounded-[24px] flex items-center justify-center flex-shrink-0 shadow-lg">
        {icon}
      </div>
      <div>
        <h3 className="text-white font-bold text-[17px] md:text-xl mb-1 leading-tight">{title}</h3>
        <p className="text-picksell-text opacity-50 text-sm md:text-[15px] font-medium">{subtitle}</p>
      </div>
    </div>
  );
}
