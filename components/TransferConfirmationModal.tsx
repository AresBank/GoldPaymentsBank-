
import React from 'react';

interface TransferConfirmationModalProps {
  amount: number;
  clabe: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const TransferConfirmationModal: React.FC<TransferConfirmationModalProps> = ({ amount, clabe, onConfirm, onCancel }) => {
  const formattedAmount = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 w-full max-w-sm">
        <h3 className="text-xl font-bold text-gold-400">Verify Transfer</h3>
        <p className="text-sm text-gray-400 mt-2">Please confirm the details below before sending.</p>
        <div className="my-6 space-y-3 bg-gray-900 p-4 rounded-lg">
          <div>
            <p className="text-sm text-gray-400">Amount</p>
            <p className="text-lg font-bold text-white">{formattedAmount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Recipient CLABE</p>
            <p className="text-lg font-bold text-white font-mono">{clabe}</p>
          </div>
        </div>
        <div className="flex justify-end space-x-4">
          <button onClick={onCancel} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            Cancel
          </button>
          <button onClick={onConfirm} className="bg-gold-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-gold-400 transition-colors">
            Confirm & Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransferConfirmationModal;
