import FeatureItem from './common/FeatureItem';
import { DevicesIcon, PercentIcon, TruckIcon } from './icons/FeatureIcons';

export default function FeatureList() {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full max-w-6xl mx-auto px-8 md:px-16 mt-16 md:mt-24 gap-12 md:gap-8 pb-12 z-20 relative">
      <FeatureItem 
        icon={<DevicesIcon />} 
        title="Instant Web & App" 
        subtitle="Start selling today" 
      />
      
      <FeatureItem 
        icon={<PercentIcon />} 
        title="Integrated payments" 
        subtitle="<1% transaction fees" 
      />
      
      <FeatureItem 
        icon={<TruckIcon />} 
        title={<>Integrated global <br className="hidden md:block" /> delivery and logistics</>} 
        subtitle="Live tracking" 
      />
    </div>
  );
}
