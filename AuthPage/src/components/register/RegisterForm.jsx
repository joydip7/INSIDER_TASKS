import InputField from '../common/InputField';

export default function RegisterForm() {
  return (
    <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 relative">
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-white text-3xl font-bold mb-2">Create an account</h1>
        <p className="text-gray-400 mb-8 text-sm">
          Already have an account? <a href="#" className="text-blue-400 hover:underline">Log in</a>
        </p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <InputField placeholder="First name" />
            <InputField placeholder="Last name" />
          </div>
          
          <InputField type="email" placeholder="Email" />
          
          <InputField typePassword={true} placeholder="Enter your password" />
          
          <div className="flex items-center gap-2 py-2">
            <input type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-600 bg-gray-700" />
            <label htmlFor="terms" className="text-xs text-gray-400 cursor-pointer">
              I agree to the <a href="#" className="underline">Terms & Conditions</a>
            </label>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition-colors">
            Create account
          </button>
        </form>

        <div className="mt-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-700"></div>
          <span className="text-gray-500 text-xs uppercase tracking-wider">Or</span>
          <div className="h-px flex-1 bg-gray-700"></div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button type="button" className="flex items-center justify-center gap-2 bg-gray-800 border border-gray-700 hover:bg-gray-700 text-white text-sm py-2.5 rounded-md">
            <i className="fa-brands fa-google"></i>
            Google
          </button>
          <button type="button" className="flex items-center justify-center gap-2 bg-gray-800 border border-gray-700 hover:bg-gray-700 text-white text-sm py-2.5 rounded-md">
            <i className="fa-brands fa-apple"></i>
            Apple
          </button>
        </div>
      </div>
    </div>
  );
}
