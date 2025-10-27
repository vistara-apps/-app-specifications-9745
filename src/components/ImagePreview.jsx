import React from 'react';
import { motion } from 'framer-motion';
import { Image, AlertCircle, Download } from 'lucide-react';

const ImagePreview = ({ imageUrl, isLoading, error }) => {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Image className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Generating Image</h2>
        </div>
        
        <div className="aspect-square bg-background rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400 text-lg">Creating your masterpiece...</p>
            <p className="text-gray-500 text-sm mt-2">This may take 30-60 seconds</p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card"
      >
        <div className="flex items-center space-x-3 mb-4">
          <AlertCircle className="w-6 h-6 text-error" />
          <h2 className="text-xl font-semibold">Generation Failed</h2>
        </div>
        
        <div className="aspect-square bg-background rounded-lg flex items-center justify-center border-2 border-dashed border-error/50">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-error mx-auto mb-4" />
            <p className="text-error text-lg mb-2">Failed to generate image</p>
            <p className="text-gray-400 text-sm">{error}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="card opacity-50">
        <div className="flex items-center space-x-3 mb-4">
          <Image className="w-6 h-6 text-gray-400" />
          <h2 className="text-xl font-semibold text-gray-400">Image Preview</h2>
        </div>
        
        <div className="aspect-square bg-background rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
          <div className="text-center">
            <Image className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Your generated image will appear here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Image className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Generated Image</h2>
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Download</span>
        </button>
      </div>
      
      <div className="aspect-square bg-background rounded-lg overflow-hidden border border-gray-700">
        <img
          src={imageUrl}
          alt="Generated NFT"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="mt-4 p-3 bg-background rounded-md">
        <p className="text-sm text-gray-400">
          <span className="text-success">✓</span> Image generated successfully
        </p>
      </div>
    </motion.div>
  );
};

export default ImagePreview;