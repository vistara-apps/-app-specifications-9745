import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENROUTER_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const useMetadataGeneration = () => {
  const [isGeneratingMetadata, setIsGeneratingMetadata] = useState(false);
  const [error, setError] = useState(null);

  const generateMetadata = async (prompt, imageUrl) => {
    setIsGeneratingMetadata(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // For demo purposes, generate metadata based on the prompt
      // In production, you would analyze the image and generate comprehensive metadata
      
      const metadata = {
        name: generateName(prompt),
        description: generateDescription(prompt),
        attributes: generateAttributes(prompt),
        category: 'Digital Art',
        rarity: generateRarity(),
        image: imageUrl,
        external_url: '',
        animation_url: '',
      };

      return metadata;
    } catch (err) {
      console.error('Metadata generation failed:', err);
      setError('Failed to generate metadata. Please try again.');
      return null;
    } finally {
      setIsGeneratingMetadata(false);
    }
  };

  const generateName = (prompt) => {
    const words = prompt.split(' ').filter(word => word.length > 3);
    const keyWords = words.slice(0, 3);
    return keyWords.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') + ' #' + Math.floor(Math.random() * 1000);
  };

  const generateDescription = (prompt) => {
    return `A unique digital artwork created from the vision: "${prompt}". This NFT represents a one-of-a-kind piece in the digital art space, combining AI creativity with human imagination.`;
  };

  const generateAttributes = (prompt) => {
    const attributes = [];
    const words = prompt.toLowerCase().split(' ');

    // Style detection
    if (words.some(w => ['abstract', 'geometric', 'minimal'].includes(w))) {
      attributes.push({ trait_type: 'Style', value: 'Abstract' });
    } else if (words.some(w => ['cyberpunk', 'futuristic', 'neon'].includes(w))) {
      attributes.push({ trait_type: 'Style', value: 'Cyberpunk' });
    } else if (words.some(w => ['mystical', 'fantasy', 'magical'].includes(w))) {
      attributes.push({ trait_type: 'Style', value: 'Fantasy' });
    } else {
      attributes.push({ trait_type: 'Style', value: 'Contemporary' });
    }

    // Color scheme
    if (words.some(w => ['vibrant', 'colorful', 'bright'].includes(w))) {
      attributes.push({ trait_type: 'Color Palette', value: 'Vibrant' });
    } else if (words.some(w => ['dark', 'black', 'shadow'].includes(w))) {
      attributes.push({ trait_type: 'Color Palette', value: 'Dark' });
    } else {
      attributes.push({ trait_type: 'Color Palette', value: 'Balanced' });
    }

    // Complexity
    attributes.push({ 
      trait_type: 'Complexity', 
      value: words.length > 10 ? 'High' : words.length > 5 ? 'Medium' : 'Simple' 
    });

    // Generation
    attributes.push({ trait_type: 'Generation', value: 'Gen 1' });

    return attributes;
  };

  const generateRarity = () => {
    const rand = Math.random();
    if (rand < 0.05) return 'Legendary';
    if (rand < 0.20) return 'Epic';
    if (rand < 0.50) return 'Rare';
    return 'Common';
  };

  return {
    generateMetadata,
    isGeneratingMetadata,
    error,
  };
};