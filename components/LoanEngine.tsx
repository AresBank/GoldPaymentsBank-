
import React, { useState } from 'react';
import LoanAgreementModal from './LoanAgreementModal';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { WithdrawIcon } from './icons/WithdrawIcon';

interface LoanEngineProps {
  maxLoanAmount: number;
  currentBalance: number;
  onLoanDisbursed: (amount: number, details: { hash: string }) => void;
}

const LoanEngine: React.FC<LoanEngineProps> = ({ maxLoanAmount, onLoanDisbursed }) => {
  const [loanAmount, setLoanAmount] = useState<number>(5000000);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showAgreement, setShowAgreement] = useState<boolean>(false);
  const [disbursedAmount, setDisbursedAmount] = useState<number | null>(null);
  const [agreementHash, setAgreementHash] = useState<string | null>(null);

  const handleApply = () => {
    setShowAgreement(true);
  };

  const handleConfirmAgreement = (hash: string) => {
    console.log('Contract signed with hash:', hash);
    setShowAgreement(false);
    setIsProcessing(true);
    setTimeout(() => {
        setIsProcessing(false);
        setDisbursedAmount(loanAmount);
        setAgreementHash(hash);
    }, 2000);
  };

  const handleWithdraw = () => {
    if (disbursedAmount && agreementHash) {
      onLoanDisbursed(disbursedAmount, { hash: agreementHash });
      setDisbursedAmount(null);
      setAgreementHash(null);
      setLoanAmount(5000000); 
    }
  };

  const handleCancelAgreement = () => {
    setShowAgreement(false);
  };
  
  const formattedLoanAmount = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(loanAmount);
  const formattedMaxLoanAmount = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(maxLoanAmount);


  return (
    <>
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
        <h3 className="text-lg font-bold text-gold-400">Loan Engine</h3>
        <p className="text-sm text-gray-400 mt-1">
          {disbursedAmount === null ? `Access credit up to ${formattedMaxLoanAmount}.` : 'Your approved loan is ready.'}
        </p>
        
        {disbursedAmount !== null ? (
          <div className="my-6 text-center">
            <p className="text-sm font-medium text-gray-300">Loan Approved</p>
            <p className="text-3xl font-bold text-green-400 mt-1">
              {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(disbursedAmount)}
            </p>
            <button
              onClick={handleWithdraw}
              className="w-full mt-8 bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-400 transition-colors duration-300 flex items-center justify-center"
            >
              <WithdrawIcon />
              Withdraw to Balance
            </button>
          </div>
        ) : (
          <>
            <div className="my-6">
              <label htmlFor="loan-amount" className="block text-sm font-medium text-gray-300">
                Loan Amount
              </label>
              <p className="text-3xl font-bold text-white mt-1">{formattedLoanAmount}</p>
              <input
                id="loan-amount"
                type="range"
                min="1000"
                max={maxLoanAmount}
                step="1000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer mt-4 accent-gold-500"
                disabled={isProcessing}
              />
            </div>

            <button
              onClick={handleApply}
              disabled={isProcessing}
              className="w-full bg-gold-500 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gold-400 transition-colors duration-300 disabled:bg-gold-700 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isProcessing ? (
                <>
                  <SpinnerIcon />
                  Processing...
                </>
              ) : `Request Instant Loan`}
            </button>
          </>
        )}
      </div>

      {showAgreement && (
        <LoanAgreementModal 
          loanAmount={loanAmount}
          onConfirm={handleConfirmAgreement}
          onCancel={handleCancelAgreement}
        />
      )}
    </>
  );
};

export default LoanEngine;