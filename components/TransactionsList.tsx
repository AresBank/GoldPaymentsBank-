
import React from 'react';
import { Transaction, TransactionType } from '../types';
import { IncomeIcon, ExpenseIcon, TransferIcon } from './icons/TransactionIcons';

interface TransactionsListProps {
  transactions: Transaction[];
}

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const { type, description, date, amount } = transaction;

  const Icon = () => {
    switch (type) {
      case TransactionType.INCOME: return <IncomeIcon />;
      case TransactionType.EXPENSE: return <ExpenseIcon />;
      case TransactionType.TRANSFER: return <TransferIcon />;
      default: return null;
    }
  };
  
  const amountColor = type === TransactionType.INCOME ? 'text-green-400' : 'text-gray-200';
  const sign = type === TransactionType.INCOME ? '+' : '-';

  const formattedAmount = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount);


  return (
    <li className="flex items-center justify-between py-4 px-2 hover:bg-gray-800 rounded-lg transition-colors">
      <div className="flex items-center space-x-4">
        <div className="p-2 bg-gray-700 rounded-full">
          <Icon />
        </div>
        <div>
          <p className="font-semibold text-white">{description}</p>
          <p className="text-sm text-gray-400">{date}</p>
        </div>
      </div>
      <p className={`font-semibold font-mono ${amountColor}`}>
        {sign}{formattedAmount}
      </p>
    </li>
  );
};


const TransactionsList: React.FC<TransactionsListProps> = ({ transactions }) => {
  return (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-2xl border border-gray-700">
      <h3 className="text-lg font-bold text-gold-400 mb-4">Recent Activity</h3>
      <ul>
        {transactions.map((tx) => (
          <TransactionItem key={tx.id} transaction={tx} />
        ))}
      </ul>
    </div>
  );
};

export default TransactionsList;
