import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Edit3, Save, AlertCircle } from 'lucide-react';

const MetadataPreview = ({ metadata, setMetadata, isLoading, error }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMetadata, setEditedMetadata] = useState(metadata);

  const handleEdit = () => {
    setEditedMetadata(metadata);
    setIsEditing(true);
  };

  const handleSave = () => {
    setMetadata(editedMetadata);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedMetadata(metadata);
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card"
      >
        <div className="flex items-center space-x-3 mb-4">
          <FileText className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Generating Metadata</h2>
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-background rounded mb-2"></div>
              <div className="h-8 bg-background rounded"></div>
            </div>
          ))}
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
          <h2 className="text-xl font-semibold">Metadata Generation Failed</h2>
        </div>
        <p className="text-error">{error}</p>
      </motion.div>
    );
  }

  if (!metadata) {
    return (
      <div className="card opacity-50">
        <div className="flex items-center space-x-3 mb-4">
          <FileText className="w-6 h-6 text-gray-400" />
          <h2 className="text-xl font-semibold text-gray-400">NFT Metadata</h2>
        </div>
        <p className="text-gray-400">Metadata will be generated automatically</p>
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
          <FileText className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">NFT Metadata</h2>
        </div>
        
        {!isEditing ? (
          <button onClick={handleEdit} className="btn-secondary flex items-center space-x-2">
            <Edit3 className="w-4 h-4" />
            <span>Edit</span>
          </button>
        ) : (
          <div className="flex space-x-2">
            <button onClick={handleSave} className="btn-primary flex items-center space-x-2 px-4 py-2">
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
          {isEditing ? (
            <input
              type="text"
              value={editedMetadata?.name || ''}
              onChange={(e) => setEditedMetadata({ ...editedMetadata, name: e.target.value })}
              className="input-field"
            />
          ) : (
            <div className="bg-background p-3 rounded-md">
              <p className="text-white">{metadata?.name}</p>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
          {isEditing ? (
            <textarea
              value={editedMetadata?.description || ''}
              onChange={(e) => setEditedMetadata({ ...editedMetadata, description: e.target.value })}
              className="input-field h-24 resize-none"
              rows={3}
            />
          ) : (
            <div className="bg-background p-3 rounded-md">
              <p className="text-white">{metadata?.description}</p>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Attributes</label>
          <div className="bg-background p-3 rounded-md">
            {metadata?.attributes && metadata.attributes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {metadata.attributes.map((attr, index) => (
                  <div key={index} className="bg-surface p-2 rounded border border-gray-700">
                    <div className="text-xs text-gray-400">{attr.trait_type}</div>
                    <div className="text-sm text-white">{attr.value}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No attributes generated</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <div className="bg-background p-3 rounded-md">
              <p className="text-white">{metadata?.category || 'Digital Art'}</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Rarity</label>
            <div className="bg-background p-3 rounded-md">
              <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                metadata?.rarity === 'Legendary' ? 'bg-warning/20 text-warning' :
                metadata?.rarity === 'Epic' ? 'bg-primary/20 text-primary' :
                metadata?.rarity === 'Rare' ? 'bg-accent/20 text-accent' :
                'bg-gray-600/20 text-gray-300'
              }`}>
                {metadata?.rarity || 'Common'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MetadataPreview;