import RegisterLeftPanel from './register/RegisterLeftPanel';
import RegisterForm from './register/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-page-bg flex items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="flex flex-col md:flex-row bg-brand-dark rounded-xl shadow-2xl overflow-hidden w-full max-w-[1200px] min-h-[750px]">
        {/* Left Panel - Image Area */}
        <RegisterLeftPanel />

        {/* Right Panel - Form Area */}
        <RegisterForm />
      </div>
    </div>
  );
}
