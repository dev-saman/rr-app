import { useState } from 'react';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, TrendingDown, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { dummyClub, dummyWalletTransactions, dummyFundsRequest } from '@/lib/dummyData';

export default function ClubWallet() {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [requestAmount, setRequestAmount] = useState('');
  const [requestNote, setRequestNote] = useState('');

  const handleRequestFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestAmount || parseInt(requestAmount) < 100) {
      toast.error('Minimum request amount is ₹100');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowRequestForm(false);
      setRequestAmount('');
      setRequestNote('');
      toast.success('Funds request submitted! Admin will review and approve.');
    }, 1000);
  };

  return (
    <ClubLayout>
      <Header title="Wallet" />

      <div className="px-4 py-4 space-y-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-2">Current Balance</p>
          <h2 className="text-4xl font-bold mb-4">₹{dummyClub.walletBalance}</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="opacity-75">Total Spent</p>
              <p className="font-semibold">₹{dummyClub.totalSpent}</p>
            </div>
            <div>
              <p className="opacity-75">Cost per QR</p>
              <p className="font-semibold">₹7 WhatsApp / ₹5 Email</p>
            </div>
          </div>
        </div>

        {/* Pending Request */}
        {dummyFundsRequest.status === 'pending' && (
          <div className="card-base border-l-4 border-yellow-500 bg-yellow-50">
            <p className="text-sm font-semibold text-foreground mb-1">
              Pending Request
            </p>
            <p className="text-2xl font-bold text-primary mb-2">
              ₹{dummyFundsRequest.amount}
            </p>
            <p className="text-xs text-muted-foreground">
              Submitted on{' '}
              {new Date(dummyFundsRequest.createdAt).toLocaleDateString('en-IN')}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Status: <span className="font-semibold text-yellow-700">Pending</span>
            </p>
          </div>
        )}

        {/* Request Funds Form */}
        {!showRequestForm ? (
          <Button
            onClick={() => setShowRequestForm(true)}
            className="w-full"
            variant="outline"
          >
            <Plus className="w-4 h-4 mr-2" />
            Request Funds
          </Button>
        ) : (
          <div className="card-base space-y-4">
            <h3 className="text-heading text-base font-semibold text-foreground">
              Request Funds
            </h3>
            <form onSubmit={handleRequestFunds} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Amount (₹) *
                </label>
                <Input
                  type="number"
                  placeholder="Minimum ₹100"
                  value={requestAmount}
                  onChange={(e) => setRequestAmount(e.target.value)}
                  min="100"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Note (Optional)
                </label>
                <textarea
                  placeholder="Why do you need these funds?"
                  value={requestNote}
                  onChange={(e) => setRequestNote(e.target.value)}
                  disabled={loading}
                  className="w-full px-3 py-2 border border-border rounded text-sm resize-none"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowRequestForm(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Transaction History */}
        <div className="space-y-3">
          <h3 className="text-heading text-sm font-semibold text-foreground">
            Recent Transactions
          </h3>
          <div className="space-y-2">
            {dummyWalletTransactions.map((txn) => (
              <div key={txn.id} className="card-base flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {txn.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(txn.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div className={`text-right ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                  <p className="text-sm font-semibold">
                    {txn.type === 'credit' ? '+' : '-'}₹{txn.amount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="card-base bg-blue-50 border border-blue-200">
          <p className="text-xs text-blue-900">
            <strong>ℹ️ How it works:</strong> Request funds through this app. Our admin team will review and approve within 24 hours. Once approved, funds will be added to your wallet.
          </p>
        </div>
      </div>
    </ClubLayout>
  );
}
