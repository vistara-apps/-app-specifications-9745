import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AppShell from './components/AppShell';
import PromptInput from './components/PromptInput';
import ImagePreview from './components/ImagePreview';
import MetadataPreview from './components/MetadataPreview';
import SupplyConfig from './components/SupplyConfig';
import PurchaseButton from './components/PurchaseButton';
import { useImageGeneration } from './hooks/useImageGeneration';
import { useMetadataGeneration } from './hooks/useMetadataGeneration';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [prompt, setPrompt] = useState('');
  const [supply, setSupply] = useState(1000);
  const [metadata, setMetadata] = useState(null);
  const [paid, setPaid] = useState(false);

  const { generateImage, imageUrl, isGenerating, error: imageError } = useImageGeneration();
  const { generateMetadata, isGeneratingMetadata, error: metadataError } = useMetadataGeneration();
  const { createSession } = usePaymentContext();

  const handlePromptSubmit = async () => {
    if (!prompt.trim()) return;
    
    setCurrentStep(2);
    const image = await generateImage(prompt);
    
    if (image) {
      setCurrentStep(3);
      const meta = await generateMetadata(prompt, image);
      if (meta) {
        setMetadata(meta);
        setCurrentStep(4);
      }
    }
  };

  const handlePurchase = async () => {
    try {
      await createSession();
      setPaid(true);
      setCurrentStep(5);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const resetFlow = () => {
    setCurrentStep(1);
    setPrompt('');
    setMetadata(null);
    setPaid(false);
  };

  return (
    <AppShell>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-gradient">NFT-MintGen</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Generate NFT images and metadata from a single prompt. Mint your imagination into reality.
            </p>
          </motion.div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex space-x-4">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    currentStep >= step
                      ? 'bg-primary text-white'
                      : 'bg-surface text-gray-400 border border-gray-600'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Left Panel */}
            <div className="space-y-6">
              <PromptInput
                prompt={prompt}
                setPrompt={setPrompt}
                onSubmit={handlePromptSubmit}
                disabled={isGenerating || currentStep > 1}
              />
              
              {currentStep >= 4 && (
                <SupplyConfig
                  supply={supply}
                  setSupply={setSupply}
                  disabled={paid}
                />
              )}
              
              {currentStep >= 4 && !paid && (
                <PurchaseButton
                  onPurchase={handlePurchase}
                  disabled={!metadata}
                />
              )}
              
              {paid && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="card text-center"
                >
                  <div className="text-success text-2xl mb-4">✓</div>
                  <h3 className="text-xl font-semibold mb-2">NFT Generated Successfully!</h3>
                  <p className="text-gray-400 mb-4">Your NFT has been created and is ready for minting.</p>
                  <button onClick={resetFlow} className="btn-secondary">
                    Create Another NFT
                  </button>
                </motion.div>
              )}
            </div>

            {/* Right Panel */}
            <div className="space-y-6">
              <ImagePreview
                imageUrl={imageUrl}
                isLoading={isGenerating}
                error={imageError}
              />
              
              {currentStep >= 3 && (
                <MetadataPreview
                  metadata={metadata}
                  setMetadata={setMetadata}
                  isLoading={isGeneratingMetadata}
                  error={metadataError}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default App;