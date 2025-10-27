import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Shield, Zap } from 'lucide-react';

const PurchaseButton = ({ onPurchase, disabled }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePurchase = async () => {
    setIsProcessing(true);
    try {
      await onPurchase();
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center space-x-3 mb-4">
        <CreditCard className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-semibold">Complete Your NFT</h2>
      </div>

      <div className="space-y-4">
        {/* Pricing Card */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">NFT Generation</h3>
              <p className="text-gray-300 text-sm">Image + Metadata + IPFS Storage</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gradient">$0.99</div>
              <div className="text-gray-400 text-sm">per NFT</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-2">
          <div className="flex items-center space-x-3 text-sm text-gray-300">
            <Zap className="w-4 h-4 text-accent" />
            <span>AI-generated unique artwork</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-300">
            <Shield className="w-4 h-4 text-accent" />
            <span>Automatic metadata generation</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-300">
            <Shield className="w-4 h-4 text-accent" />
            <span>IPFS storage included</span>
          </div>
        </div>

        {/* Purchase Button */}
        <button
          onClick={handlePurchase}
          disabled={disabled || isProcessing}
          className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Processing Payment...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <CreditCard className="w-5 h-5" />
              <span>Pay $0.99 & Generate NFT</span>
            </div>
          )}
        </button>

        {/* Security Notice */}
        <div className="text-center text-xs text-gray-400 space-y-1">
          <p>🔒 Secure payment powered by Web3 wallet</p>
          <p>💎 Your NFT will be ready immediately after payment</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PurchaseButton;