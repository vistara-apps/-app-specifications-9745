import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Lightbulb } from 'lucide-react';

const PromptInput = ({ prompt, setPrompt, onSubmit, disabled }) => {
  const [focused, setFocused] = useState(false);

  const examplePrompts = [
    "A futuristic cyberpunk cityscape with neon lights",
    "Abstract geometric patterns in vibrant colors",
    "A mystical forest with glowing mushrooms",
    "Digital art of a space explorer on Mars",
    "Minimalist portrait of a robot with emotions"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !disabled) {
      onSubmit();
    }
  };

  const handleExampleClick = (example) => {
    if (!disabled) {
      setPrompt(example);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center space-x-3 mb-4">
        <Wand2 className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-semibold">Describe Your NFT</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Enter a detailed description of your NFT image..."
            className={`input-field h-32 resize-none transition-all duration-300 ${
              focused ? 'ring-2 ring-primary/20 border-primary' : ''
            }`}
            disabled={disabled}
            rows={4}
          />
          <div className={`absolute bottom-3 right-3 text-sm transition-colors ${
            prompt.length > 10 ? 'text-success' : 'text-gray-500'
          }`}>
            {prompt.length}/500
          </div>
        </div>

        <button
          type="submit"
          disabled={disabled || !prompt.trim()}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {disabled ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Generating...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <Wand2 className="w-4 h-4" />
              <span>Generate NFT</span>
            </div>
          )}
        </button>
      </form>

      {/* Example Prompts */}
      <div className="mt-6">
        <div className="flex items-center space-x-2 mb-3">
          <Lightbulb className="w-4 h-4 text-warning" />
          <span className="text-sm font-medium text-gray-300">Example Prompts</span>
        </div>
        <div className="space-y-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              disabled={disabled}
              className="w-full text-left text-sm text-gray-400 hover:text-white hover:bg-background rounded-md p-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              "{example}"
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PromptInput;