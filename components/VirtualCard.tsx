import React, { useState, useEffect } from 'react';
import { GoldIcon } from './icons/GoldIcon';

const VirtualCard: React.FC = () => {
  const [cvv, setCvv] = useState<string>('•••');

  const generateCvv = () => {
    const newCvv = Math.floor(100 + Math.random() * 900).toString();
    setCvv(newCvv);
  };
  
  useEffect(() => {
    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setTimeout> for browser compatibility.
    let timer: ReturnType<typeof setTimeout>;
    if (cvv !== '•••') {
      timer = setTimeout(() => setCvv('•••'), 5000);
    }
    return () => clearTimeout(timer);
  }, [cvv]);

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
      <h3 className="text-lg font-bold text-gold-400 mb-4">Virtual Card</h3>
      <div className="bg-black rounded-lg p-5 aspect-[1.586] flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gold-900/30 via-transparent to-gold-800/20"></div>
        <div className="flex justify-between items-start z-10">
          <span className="font-mono text-xs text-gray-300">GoldPayments Premium</span>
          <GoldIcon />
        </div>
        <div className="z-10">
          <p className="font-mono tracking-widest text-lg md:text-xl text-gray-200">
            4000 1234 5678 9010
          </p>
          <div className="flex justify-between items-end mt-2">
             <div>
                <p className="text-xs text-gray-500">VALID THRU</p>
                <p className="font-mono text-sm text-gray-300">12/28</p>
             </div>
             <div className="text-right">
                <p className="text-xs text-gray-500">HOLDER</p>
                <p className="font-mono text-sm text-gray-300">PREMIUM USER</p>
             </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-between items-center bg-gray-900 p-3 rounded-lg">
        <div>
          <span className="text-xs text-gray-400">CVV</span>
          <p className="font-mono text-lg font-bold text-white tracking-widest">{cvv}</p>
        </div>
        <button 
          onClick={generateCvv}
          className="text-sm font-bold text-gold-400 hover:text-gold-300 transition-colors"
        >
          {cvv === '•••' ? 'Show CVV' : 'Hide CVV'}
        </button>
      </div>
    </div>
  );
};

export default VirtualCard;
