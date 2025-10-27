import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-20 bg-surface flex-shrink-0 flex items-center justify-between px-6 md:px-8 border-b border-slate-200">
      <div>
        <h2 className="text-xl font-semibold text-text-primary">Chào mừng, Nhà tiếp thị liên kết!</h2>
        <p className="text-sm text-text-secondary">Đây là tổng quan chiến dịch của bạn hôm nay.</p>
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative text-slate-500 hover:text-slate-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V5a2 2 0 10-4 0v.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.436L2 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
          </span>
        </button>
        <img
          className="h-10 w-10 rounded-full object-cover"
          src="https://picsum.photos/100"
          alt="User avatar"
        />
      </div>
    </header>
  );
};

export default Header;