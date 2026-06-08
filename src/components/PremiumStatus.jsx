import React, { useState, useEffect } from 'react';
import { getUserPremiumStatus, getTransactionHistory, generateInvoice } from '../utils/midtrans';

function PremiumStatus() {
  const [premiumStatus, setPremiumStatus] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = () => {
    const status = getUserPremiumStatus();
    const history = getTransactionHistory();
    setPremiumStatus(status);
    setTransactions(history);
  };

  if (!premiumStatus) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 max-w-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600">star</span>
            <span className="font-bold text-gray-900">Status Premium</span>
          </div>
          <button 
            onClick={() => setShowDetails(!showDetails)}
            className="text-gray-500 hover:text-gray-700"
          >
            <span className="material-symbols-outlined">
              {showDetails ? 'expand_less' : 'expand_more'}
            </span>
          </button>
        </div>
        
        <div className="mb-3">
          {premiumStatus.isPremium ? (
            <div className="flex items-center gap-2 text-green-600">
              <span className="material-symbols-outlined">check_circle</span>
              <span className="font-medium">Akun Premium Aktif</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-gray-600">
              <span className="material-symbols-outlined">info</span>
              <span className="font-medium">Akun Gratis</span>
            </div>
          )}
        </div>
        
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            {premiumStatus.isPremium ? (
              <>
                <p className="text-sm text-gray-600 mb-2">
                  Berlaku hingga: {new Date(premiumStatus.expiryDate).toLocaleDateString('id-ID')}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Sisa hari: <span className="font-bold">{premiumStatus.daysLeft} hari</span>
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-600 mb-4">
                Upgrade ke Premium untuk akses tanpa batas
              </p>
            )}
            
            {transactions.length > 0 && (
              <div className="mt-3">
                <p className="text-sm font-medium text-gray-900 mb-2">Riwayat Transaksi:</p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {transactions.slice(-3).map((tx, index) => (
                    <div key={index} className="text-xs p-2 bg-gray-50 rounded">
                      <div className="flex justify-between">
                        <span className="font-medium">{tx.package_type}</span>
                        <span className={tx.status === 'success' ? 'text-green-600' : 'text-yellow-600'}>
                          {tx.status}
                        </span>
                      </div>
                      <div className="text-gray-500">
                        Rp {tx.gross_amount?.toLocaleString('id-ID')} • {new Date(tx.created_at).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {!premiumStatus.isPremium && (
          <button 
            onClick={() => window.location.hash = 'premium'}
            className="mt-3 w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Upgrade Sekarang
          </button>
        )}
      </div>
    </div>
  );
}

export default PremiumStatus;