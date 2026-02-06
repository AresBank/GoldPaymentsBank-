
import React, { useState } from 'react';
import { TransactionType } from '../types';

interface AddFundsModalProps {
  onClose: () => void;
  onConfirm: (amount: number, description: string, type: TransactionType) => void;
}

const AddFundsModal: React.FC<AddFundsModalProps> = ({ onClose, onConfirm }) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleConfirm = () => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    setError('');
    onConfirm(numericAmount, 'Funds added via deposit', TransactionType.INCOME);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 w-full max-w-sm">
        <h3 className="text-xl font-bold text-gold-400">Add Funds</h3>
        <p className="text-sm text-gray-400 mt-1">Enter the amount you wish to deposit.</p>
        <div className="my-6">
          <label htmlFor="add-amount" className="block text-sm font-medium text-gray-300">
            Amount (MXN)
          </label>
          <input
            id="add-amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full mt-1 bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-gold-500 focus:border-gold-500"
          />
        </div>

        {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

        <div className="flex justify-end space-x-4">
          <button onClick={onClose} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            Cancel
          </button>
          <button onClick={handleConfirm} className="bg-gold-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-gold-400 transition-colors">
            Confirm Deposit
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddFundsModal;
