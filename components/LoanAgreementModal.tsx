
import React, { useState } from 'react';

declare global {
    interface Window {
        jspdf: any;
    }
}

interface LoanAgreementModalProps {
  loanAmount: number;
  onConfirm: (hash: string) => void;
  onCancel: () => void;
}

const LoanAgreementModal: React.FC<LoanAgreementModalProps> = ({ loanAmount, onConfirm, onCancel }) => {
  const [isSigning, setIsSigning] = useState(false);

  const formattedLoanAmount = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(loanAmount);
  
  const generateContractHash = async (contractText: string): Promise<string> => {
      const encoder = new TextEncoder();
      const data = encoder.encode(contractText);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      return hashHex;
  };
  
  const generatePDF = (contractText: string, hash: string) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("GoldPayments - Digital Loan Agreement", 10, 20);

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    const splitText = doc.splitTextToSize(contractText, 180);
    doc.text(splitText, 10, 40);

    doc.setFontSize(9);
    doc.setFont("courier", "normal");
    doc.text(`Contract Hash (SHA-256):`, 10, 150);
    const splitHash = doc.splitTextToSize(hash, 180);
    doc.text(splitHash, 10, 157);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Electronically signed and accepted by the user.", 10, 180);

    doc.save(`GoldPayments_Loan_${loanAmount}_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleSignAndAccept = async () => {
    setIsSigning(true);
    const terms = `This Digital Loan Agreement ("Agreement") is entered into on ${new Date().toLocaleDateString('es-MX')}.
      
1.  PARTIES: GoldPayments ("Lender") and the undersigned user ("Borrower").
2.  LOAN AMOUNT: The Lender agrees to lend the Borrower the principal sum of ${formattedLoanAmount} MXN.
3.  REPAYMENT: The Borrower agrees to repay the loan in full according to the terms presented in their GoldPayments account dashboard.
4.  ELECTRONIC SIGNATURE: By clicking "Sign & Accept", the Borrower agrees to be bound by the terms of this Agreement. This action constitutes a valid electronic signature.
    `;
    
    try {
        const hash = await generateContractHash(terms);
        generatePDF(terms, hash);
        onConfirm(hash);
    } catch (error) {
        console.error("Failed to sign contract:", error);
        alert("There was an error signing the contract. Please try again.");
    } finally {
        setIsSigning(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 w-full max-w-lg">
        <h3 className="text-xl font-bold text-gold-400">Digital Loan Agreement</h3>
        <div className="my-4 p-4 bg-gray-900 rounded-lg max-h-64 overflow-y-auto text-gray-300 text-sm space-y-3">
          <p className="font-bold mb-2">Terms & Conditions:</p>
          <p>This Digital Loan Agreement ("Agreement") is entered into on {new Date().toLocaleDateString('es-MX')}.</p>
          <p>1. <strong>PARTIES:</strong> GoldPayments ("Lender") and the undersigned user ("Borrower").</p>
          <p>2. <strong>LOAN AMOUNT:</strong> The Lender agrees to lend the Borrower the principal sum of <strong>{formattedLoanAmount} MXN</strong>.</p>
          <p>3. <strong>REPAYMENT:</strong> The Borrower agrees to repay the loan in full according to the terms presented in their GoldPayments account dashboard.</p>
          <p>4. <strong>ELECTRONIC SIGNATURE:</strong> By clicking "Sign & Accept", the Borrower agrees to be bound by the terms of this Agreement. This action constitutes a valid electronic signature.</p>
        </div>
        <div className="flex justify-end space-x-4">
          <button onClick={onCancel} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            Cancel
          </button>
          <button onClick={handleSignAndAccept} disabled={isSigning} className="bg-gold-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-gold-400 transition-colors disabled:bg-gold-700 disabled:cursor-not-allowed">
            {isSigning ? 'Signing...' : 'Sign & Accept'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoanAgreementModal;