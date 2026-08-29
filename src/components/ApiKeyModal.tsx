import React, { useState } from 'react';
import { Key, X, ExternalLink, Check, ShieldCheck } from 'lucide-react';

interface ApiKeyModalProps {
  apiKey: string;
  onSave: (key: string) => void;
  onClose: () => void;
}

export default function ApiKeyModal({
  apiKey,
  onSave,
  onClose,
}: ApiKeyModalProps) {
  const [inputKey, setInputKey] = useState(apiKey);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(inputKey.trim());
  };

  const handleClear = () => {
    setInputKey('');
    onSave('');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1e1e1f] border border-[#3c4043] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col">

        {/* Header */}
        <div className="p-4 border-b border-[#3c4043] flex items-center justify-between bg-[#28292a]">
          <div className="flex items-center space-x-2">
            <Key className="w-5 h-5 text-[#a8c7fa]" />
            <h2 className="font-semibold text-white text-base">Gemini API Key</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#9aa0a6] hover:text-white hover:bg-[#3c4043] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-xs text-[#9aa0a6] leading-relaxed">
            Configure your personal Gemini API Key from Google AI Studio. Your key will be stored securely in your browser’s local storage.
          </p>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-white">
              API Key String
            </label>
            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-[#131314] text-white border border-[#3c4043] rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-[#a8c7fa]"
            />
          </div>

          <div className="flex items-center space-x-2 text-[11px] text-emerald-400 bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-800/40">
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            <span>Keys are sent directly to Google AI endpoints and never transmitted elsewhere.</span>
          </div>

          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-xs text-[#a8c7fa] hover:underline pt-1"
          >
            <span>Get an API Key from Google AI Studio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Action buttons */}
          <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#3c4043]">
            {apiKey && (
              <button
                type="button"
                onClick={handleClear}
                className="px-3.5 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-950/30 border border-rose-900/50 transition"
              >
                Clear Key
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl text-xs text-[#9aa0a6] hover:bg-[#28292a] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#385898] hover:bg-[#2b4478] text-white text-xs font-medium rounded-xl transition shadow flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save Key</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
