import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  const baseStyles = 'w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow duration-200';
  
  const combinedClassName = `${baseStyles} ${className}`;

  return (
    <input className={combinedClassName} {...props} />
  );
};

export default Input;