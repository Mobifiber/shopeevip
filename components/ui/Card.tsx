import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-surface rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col ${className}`}>
      {children}
    </div>
  );
};

export default Card;