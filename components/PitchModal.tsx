import React, { useState } from 'react';
import { Library, PitchRequest } from '../types';
import { generatePitch } from '../services/geminiService';
import { X, Sparkles, Copy, Loader2, Send } from 'lucide-react';

interface PitchModalProps {
  library: Library | null;
  onClose: () => void;
}

export const PitchModal: React.FC<PitchModalProps> = ({ library, onClose }) => {
  const [eventType, setEventType] = useState('Community Science Workshop');
  const [audience, setAudience] = useState('Local primary school children (ages 7-12)');
  const [benefits, setBenefits] = useState('Engages youth in STEM, increases library foot traffic on weekends.');
  
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!library) return null;

  const handleGenerate = async () => {
    setIsLoading(true);
    setError('');
    setGeneratedEmail('');

    const request: PitchRequest = {
      libraryName: library.name,
      eventType: eventType,
      targetAudience: audience,
      keyBenefits: benefits
    };

    const result = await generatePitch(request);
    
    if (result.startsWith("Error")) {
        setError(result);
    } else {
        setGeneratedEmail(result);
    }
    setIsLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedEmail);
    // Could add a toast here
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              AI Pitch Generator
            </h2>
            <p className="text-sm text-gray-500">Targeting: <span className="font-semibold text-gray-700">{library.name}</span></p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {!generatedEmail && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
                <p><strong>Tip:</strong> Libraries with {library.fundingTier} budget tiers like {library.name} prioritize events that align with their community goals. Be specific about the benefits.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type / Idea</label>
                <input 
                  type="text" 
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="e.g. Local History Exhibition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                <input 
                  type="text" 
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="e.g. Seniors, Teens, Young Families"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Key Benefits to Library</label>
                <textarea 
                  value={benefits}
                  onChange={(e) => setBenefits(e.target.value)}
                  className="w-full rounded-lg border-gray-300 border px-3 py-2 text-sm h-24 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
                  placeholder="e.g. Brings in new visitors, supports literacy goals..."
                />
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-3 text-indigo-600">
               <Loader2 className="w-8 h-8 animate-spin" />
               <p className="text-sm font-medium">Consulting Gemini to write your perfect pitch...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-lg text-sm">
              {error}
            </div>
          )}

          {generatedEmail && !isLoading && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Generated Draft</h3>
                <button onClick={() => setGeneratedEmail('')} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                  Edit Inputs
                </button>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                {generatedEmail}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          
          {!generatedEmail ? (
            <button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Generating...' : 'Generate with Gemini'}
              {!isLoading && <Sparkles className="w-4 h-4" />}
            </button>
          ) : (
            <button 
              onClick={copyToClipboard}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors"
            >
              Copy to Clipboard
              <Copy className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};