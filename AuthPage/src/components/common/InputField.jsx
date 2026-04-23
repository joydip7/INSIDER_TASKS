import { useState } from 'react';
import { EyeIcon, EyeSlashIcon } from '../icons/AuthIcons';

export default function InputField({ type = "text", placeholder, containerClassName, typePassword }) {
  const [showPassword, setShowPassword] = useState(false);
  
  const actualType = typePassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className={`relative ${containerClassName || ""}`}>
      <input
        type={actualType}
        placeholder={placeholder}
        className="w-full bg-[#1e2632] border border-gray-600 text-white text-sm rounded-md px-4 py-3 placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
      />
      {typePassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-white"
        >
          {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
        </button>
      )}
    </div>
  );
}
