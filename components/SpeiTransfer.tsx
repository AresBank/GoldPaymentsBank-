
import React, { useState } from 'react';
import TransferConfirmationModal from './TransferConfirmationModal';

interface SpeiTransferProps {
    onTransfer: (amount: number, clabe: string) => void;
    balance: number;
}

const SpeiTransfer: React.FC<SpeiTransferProps> = ({ onTransfer, balance }) => {
  const [clabe, setClabe] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [confirmationDetails, setConfirmationDetails] = useState<{ amount: number; clabe: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const numericAmount = parseFloat(amount);

    if (!clabe || clabe.length !== 18 || !/^\d+$/.test(clabe)) {
      setError('Please enter a valid 18-digit CLABE.');
      return;
    }
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    if (numericAmount > balance) {
      setError('Insufficient funds for this transfer.');
      return;
    }
    
    setConfirmationDetails({ amount: numericAmount, clabe });
  };

  const handleConfirmTransfer = () => {
    if (confirmationDetails) {
      onTransfer(confirmationDetails.amount, confirmationDetails.clabe);
      setClabe('');
      setAmount('');
      setConfirmationDetails(null);
    }
  };

  return (
    <>
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
        <h3 className="text-lg font-bold text-gold-400">Transfer Funds</h3>
        <p className="text-sm text-gray-400 mt-1">Send funds to any Mexican bank account.</p>
        
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="clabe" className="block text-sm font-medium text-gray-300">
              Recipient CLABE (18 digits)
            </label>
            <input
              id="clabe"
              type="text"
              value={clabe}
              onChange={(e) => setClabe(e.target.value.replace(/\D/g, ''))}
              maxLength={18}
              placeholder="000000000000000000"
              className="w-full mt-1 bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-gold-500 focus:border-gold-500"
            />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-300">
              Amount (MXN)
            </label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full mt-1 bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-gold-500 focus:border-gold-500"
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}
          
          <button
            type="submit"
            className="w-full bg-gold-500 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gold-400 transition-colors duration-300"
          >
            Review Transfer
          </button>
        </form>
      </div>
      {confirmationDetails && (
        <TransferConfirmationModal
          amount={confirmationDetails.amount}
          clabe={confirmationDetails.clabe}
          onConfirm={handleConfirmTransfer}
          onCancel={() => setConfirmationDetails(null)}
        />
      )}
    </>
  );
};

export default SpeiTransfer;