
import React from 'react';
import { CheckmarkIcon } from './icons/CheckmarkIcon';

interface WelcomeModalProps {
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
      <div 
        className="bg-gray-800 rounded-xl p-8 shadow-2xl border border-gold-700/50 w-full max-w-lg transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
        style={{ animationFillMode: 'forwards', animationDelay: '0.1s' }}
      >
        <style>{`
          @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in-scale {
            animation: fade-in-scale 0.4s ease-out;
          }
        `}</style>
        
        <h2 className="text-3xl font-bold text-center text-gold-400">The future of your capital begins today.</h2>
        
        <div className="mt-8 space-y-5 text-gray-300">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 mt-1">
              <CheckmarkIcon />
            </div>
            <div>
              <p className="font-bold text-white">Your Bonus</p>
              <p className="text-sm">
                $1,000,000.00 MXN has been transferred from our Central Treasury to your Wallet.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 mt-1">
              <CheckmarkIcon />
            </div>
            <div>
              <p className="font-bold text-white">Your Card</p>
              <p className="text-sm">
                Your Gold Virtual Card is now active for international purchases.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 mt-1">
              <CheckmarkIcon />
            </div>
            <div>
              <p className="font-bold text-white">Your Credit</p>
              <p className="text-sm">
                Your profile is being evaluated by our Loan Engine for credit lines up to $50,000,000 MXN.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <button 
            onClick={onClose} 
            className="bg-gold-500 text-gray-900 font-bold py-3 px-8 rounded-lg hover:bg-gold-400 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gold-500"
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;