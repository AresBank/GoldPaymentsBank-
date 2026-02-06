
import React, { useState } from 'react';
import AddFundsModal from './AddFundsModal';
import { TransactionType } from '../types';

interface BalanceCardProps {
  balance: number;
  onTransaction: (amount: number, description: string, type: TransactionType) => void;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance, onTransaction }) => {
  const [isAddFundsOpen, setIsAddFundsOpen] = useState(false);

  const formattedBalance = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(balance);

  return (
    <>
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
        <p className="text-sm text-gray-400 mb-2">Total Balance</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
          {formattedBalance}
        </h2>
        <div className="mt-6 flex space-x-4">
          <button 
            onClick={() => setIsAddFundsOpen(true)}
            className="bg-gold-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-gold-400 transition-all duration-300 transform hover:scale-105">
            Add Funds
          </button>
        </div>
      </div>

      {isAddFundsOpen && (
        <AddFundsModal
          onClose={() => setIsAddFundsOpen(false)}
          onConfirm={onTransaction}
        />
      )}
    </>
  );
};

export default BalanceCard;