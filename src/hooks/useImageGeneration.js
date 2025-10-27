import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENROUTER_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const useImageGeneration = () => {
  const [imageUrl, setImageUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generateImage = async (prompt) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      // For demo purposes, we'll use a placeholder image generation
      // In production, you would use DALL-E, Midjourney, or Stable Diffusion API
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a placeholder image based on the prompt
      const imagePrompt = encodeURIComponent(prompt);
      const demoImageUrl = `https://picsum.photos/512/512?random=${Date.now()}&text=${imagePrompt}`;
      
      // In a real implementation, you would do:
      // const response = await openai.images.generate({
      //   model: "dall-e-3",
      //   prompt: prompt,
      //   n: 1,
      //   size: "1024x1024",
      // });
      // const imageUrl = response.data[0].url;
      
      setImageUrl(demoImageUrl);
      return demoImageUrl;
    } catch (err) {
      console.error('Image generation failed:', err);
      setError('Failed to generate image. Please try again.');
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateImage,
    imageUrl,
    isGenerating,
    error,
  };
};