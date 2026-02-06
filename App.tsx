
import React, { useState } from 'react';
import Header from './components/Header';
import BalanceCard from './components/BalanceCard';
import LoanEngine from './components/LoanEngine';
import VirtualCard from './components/VirtualCard';
import TransactionsList from './components/TransactionsList';
import WelcomeModal from './components/WelcomeModal';
import { Transaction, TransactionType } from './types';
import SpeiTransfer from './components/SpeiTransfer';

const App: React.FC = () => {
  const [balance, setBalance] = useState<number>(1000000);
  const [showWelcomeModal, setShowWelcomeModal] = useState<boolean>(true);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', type: TransactionType.INCOME, description: 'Welcome Bonus', amount: 1000000, date: new Date().toLocaleDateString() },
    { id: '2', type: TransactionType.EXPENSE, description: 'Netflix Subscription', amount: 299, date: '2023-10-25' },
    { id: '3', type: TransactionType.EXPENSE, description: 'Amazon Purchase', amount: 1250.50, date: '2023-10-24' },
    { id: '4', type: TransactionType.TRANSFER, description: 'SPEI Transfer Sent', amount: 5000, date: '2023-10-22' },
  ]);

  const handleTransaction = (amount: number, description: string, type: TransactionType) => {
    const newTransaction: Transaction = {
      id: (transactions.length + 1).toString(),
      amount,
      description,
      type,
      date: new Date().toLocaleDateString(),
    };
    
    setTransactions(prev => [newTransaction, ...prev]);

    if (type === TransactionType.INCOME) {
      setBalance(prev => prev + amount);
    } else {
      setBalance(prev => prev - amount);
    }
  };

  const handleSpeiTransfer = (amount: number, clabe: string) => {
    handleTransaction(amount, `SPEI Transfer to account ${clabe.slice(-4)}`, TransactionType.TRANSFER);
  };


  return (
    <>
      {showWelcomeModal && <WelcomeModal onClose={() => setShowWelcomeModal(false)} />}
      <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Header />
          <main className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <BalanceCard balance={balance} onTransaction={handleTransaction} />
              <TransactionsList transactions={transactions} />
            </div>
            <div className="space-y-8">
              <VirtualCard />
              <SpeiTransfer 
                balance={balance}
                onTransfer={handleSpeiTransfer}
              />
              <LoanEngine 
                maxLoanAmount={50000000} 
                currentBalance={balance} 
                onLoanDisbursed={(amount, details) => handleTransaction(amount, `Loan Disbursed (Ref: ${details.hash.slice(0, 8)}...)`, TransactionType.INCOME)} 
              />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default App;