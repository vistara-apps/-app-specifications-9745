import React from 'react';
import { motion } from 'framer-motion';
import { Hash, Info } from 'lucide-react';

const SupplyConfig = ({ supply, setSupply, disabled }) => {
  const presetSupplies = [1, 10, 100, 1000, 10000];

  const handleSupplyChange = (value) => {
    if (!disabled && value >= 1 && value <= 100000) {
      setSupply(value);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center space-x-3 mb-4">
        <Hash className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-semibold">Supply Configuration</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Total Supply
          </label>
          <input
            type="number"
            min="1"
            max="100000"
            value={supply}
            onChange={(e) => handleSupplyChange(parseInt(e.target.value) || 1)}
            disabled={disabled}
            className="input-field"
            placeholder="Enter total supply"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Quick Select
          </label>
          <div className="grid grid-cols-5 gap-2">
            {presetSupplies.map((preset) => (
              <button
                key={preset}
                onClick={() => handleSupplyChange(preset)}
                disabled={disabled}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  supply === preset
                    ? 'bg-primary text-white'
                    : 'bg-background text-gray-300 hover:bg-gray-700 hover:text-white'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-background p-3 rounded-md">
          <div className="flex items-start space-x-2">
            <Info className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
            <div className="text-sm text-gray-300">
              <p className="font-medium mb-1">Supply Impact</p>
              <ul className="text-gray-400 space-y-1">
                <li>• Lower supply = Higher potential value per NFT</li>
                <li>• Higher supply = More accessible to collectors</li>
                <li>• Supply cannot be changed after minting</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-background p-3 rounded-md">
            <div className="text-gray-400">Current Supply</div>
            <div className="text-xl font-semibold text-white">
              {supply.toLocaleString()}
            </div>
          </div>
          <div className="bg-background p-3 rounded-md">
            <div className="text-gray-400">Rarity Level</div>
            <div className="text-xl font-semibold">
              <span className={
                supply <= 10 ? 'text-warning' :
                supply <= 100 ? 'text-primary' :
                supply <= 1000 ? 'text-accent' :
                'text-gray-300'
              }>
                {supply <= 10 ? 'Ultra Rare' :
                 supply <= 100 ? 'Rare' :
                 supply <= 1000 ? 'Limited' :
                 'Common'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SupplyConfig;