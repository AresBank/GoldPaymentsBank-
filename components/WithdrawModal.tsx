
import React, { useState } from 'react';
import { TransactionType } from '../types';
import TransferConfirmationModal from './TransferConfirmationModal';

interface WithdrawModalProps {
  balance: number;
  onClose: () => void;
  onConfirm: (amount: number, description: string, type: TransactionType) => void;
}

const WithdrawModal: React.FC<WithdrawModalProps> = ({ balance, onClose, onConfirm }) => {
  const [amount, setAmount] = useState('');
  const [clabe, setClabe] = useState('');
  const [error, setError] = useState('');
  const [confirmationDetails, setConfirmationDetails] = useState<{ amount: number; clabe: string } | null>(null);

  const handleVerify = () => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    if (numericAmount > balance) {
      setError('Withdrawal amount cannot exceed your balance.');
      return;
    }
    if (!clabe || clabe.length !== 18 || !/^\d+$/.test(clabe)) {
      setError('Please enter a valid 18-digit CLABE.');
      return;
    }
    setError('');
    setConfirmationDetails({ amount: numericAmount, clabe });
  };

  const handleConfirm = () => {
    if (confirmationDetails) {
      onConfirm(confirmationDetails.amount, `SPEI Transfer to account ${confirmationDetails.clabe.slice(-4)}`, TransactionType.TRANSFER);
      setConfirmationDetails(null);
      onClose();
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
        <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 w-full max-w-sm">
          <h3 className="text-xl font-bold text-gold-400">Send Funds</h3>
          <p className="text-sm text-gray-400 mt-1">Enter transfer details.</p>
          <form onSubmit={(e) => { e.preventDefault(); handleVerify(); }} className="mt-6 space-y-4">
            <div>
              <label htmlFor="withdraw-amount" className="block text-sm font-medium text-gray-300">
                Amount (MXN)
              </label>
              <input
                id="withdraw-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full mt-1 bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-gold-500 focus:border-gold-500"
              />
            </div>
            <div>
              <label htmlFor="withdraw-clabe" className="block text-sm font-medium text-gray-300">
                Destination CLABE (18 digits)
              </label>
              <input
                id="withdraw-clabe"
                type="text"
                value={clabe}
                onChange={(e) => setClabe(e.target.value.replace(/\D/g, ''))}
                maxLength={18}
                placeholder="000000000000000000"
                className="w-full mt-1 bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-gold-500 focus:border-gold-500"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}
            
            <div className="flex justify-end space-x-4 pt-2">
              <button type="button" onClick={onClose} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
                Cancel
              </button>
              <button type="submit" className="bg-gold-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-gold-400 transition-colors">
                Verify Transfer
              </button>
            </div>
          </form>
        </div>
      </div>
      {confirmationDetails && (
        <TransferConfirmationModal
          amount={confirmationDetails.amount}
          clabe={confirmationDetails.clabe}
          onConfirm={handleConfirm}
          onCancel={() => setConfirmationDetails(null)}
        />
      )}
    </>
  );
};

export default WithdrawModal;