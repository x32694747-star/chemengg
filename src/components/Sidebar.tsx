import React, { useState } from 'react';
import { ModelParams } from '../App';
import {
  Sliders,
  Key,
  Code2,
  ShieldAlert,
  ChevronDown,
  Info,
  Sparkles,
  Zap,
  Brain,
  SlidersHorizontal
} from 'lucide-react';

interface SidebarProps {
  params: ModelParams;
  setParams: React.Dispatch<React.SetStateAction<ModelParams>>;
  apiKey: string;
  onOpenApiKeyModal: () => void;
  onOpenCodeExport: () => void;
}

const MODELS = [
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    desc: 'Fast, lightweight & versatile for multimodal tasks',
    icon: Zap,
    badge: 'Popular'
  },
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    desc: 'Complex reasoning, coding & long context',
    icon: Sparkles,
    badge: 'Powerful'
  },
  {
    id: 'gemini-2.5-thinking',
    name: 'Gemini 2.5 Thinking',
    desc: 'Advanced step-by-step reasoning & logic',
    icon: Brain,
    badge: 'Experimental'
  }
];

const SAFETY_LEVELS = [
  { value: 'BLOCK_NONE', label: 'Off / None' },
  { value: 'BLOCK_ONLY_HIGH', label: 'Block High Risk' },
  { value: 'BLOCK_MEDIUM_AND_ABOVE', label: 'Block Medium & Above (Default)' },
  { value: 'BLOCK_LOW_AND_ABOVE', label: 'Block Low & Above (Strict)' },
];

export default function Sidebar({
  params,
  setParams,
  apiKey,
  onOpenApiKeyModal,
  onOpenCodeExport,
}: SidebarProps) {
  const [showSafety, setShowSafety] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(true);

  const updateParam = <K extends keyof ModelParams>(key: K, value: ModelParams[K]) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const updateSafety = (category: keyof ModelParams['safetySettings'], value: string) => {
    setParams((prev) => ({
      ...prev,
      safetySettings: {
        ...prev.safetySettings,
        [category]: value,
      },
    }));
  };

  return (
    <aside className="w-80 min-w-[320px] bg-[#1e1e1f] border-r border-[#3c4043] flex flex-col h-full select-none text-sm">
      {/* Header */}
      <div className="p-4 border-b border-[#3c4043] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center text-white shadow-md">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-semibold text-white tracking-wide leading-tight">Run Settings</h1>
            <p className="text-xs text-[#9aa0a6]">Model Parameters</p>
          </div>
        </div>

        <button
          onClick={onOpenCodeExport}
          className="p-2 rounded-lg bg-[#28292a] hover:bg-[#38393b] text-[#a8c7fa] border border-[#3c4043] flex items-center space-x-1.5 transition text-xs font-medium"
          title="Get Code"
        >
          <Code2 className="w-4 h-4" />
          <span>Get Code</span>
        </button>
      </div>

      {/* Main Controls List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">

        {/* Model Selector */}
        <div>
          <label className="block text-xs font-medium text-[#9aa0a6] uppercase tracking-wider mb-2">
            Model
          </label>
          <div className="space-y-2">
            {MODELS.map((m) => {
              const Icon = m.icon;
              const isSelected = params.model === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => updateParam('model', m.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-start space-x-3 ${
                    isSelected
                      ? 'bg-[#28292a] border-[#a8c7fa] shadow-sm'
                      : 'bg-[#181819] border-[#3c4043] hover:bg-[#252627]'
                  }`}
                >
                  <div className={`mt-0.5 p-1.5 rounded-lg ${isSelected ? 'bg-[#385898] text-[#a8c7fa]' : 'bg-[#28292a] text-[#9aa0a6]'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${isSelected ? 'text-white' : 'text-[#e3e3e3]'}`}>
                        {m.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#3c4043] text-[#a8c7fa]">
                        {m.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#9aa0a6] mt-0.5 leading-snug">{m.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Temperature */}
        <div className="bg-[#28292a]/50 p-3.5 rounded-xl border border-[#3c4043]/60 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="font-medium text-white text-xs">Temperature</span>
              <div title="Controls randomness: Higher values produce more creative responses, lower values produce more deterministic results.">
                <Info className="w-3.5 h-3.5 text-[#9aa0a6] cursor-help" />
              </div>
            </div>
            <span className="text-xs font-mono text-[#a8c7fa] bg-[#1e1e1f] px-2 py-0.5 rounded border border-[#3c4043]">
              {params.temperature.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="2"
            step="0.05"
            value={params.temperature}
            onChange={(e) => updateParam('temperature', parseFloat(e.target.value))}
            className="w-full h-1.5 bg-[#3c4043] rounded-lg appearance-none cursor-pointer accent-[#a8c7fa]"
          />
          <div className="flex justify-between text-[10px] text-[#9aa0a6]">
            <span>Precise (0.0)</span>
            <span>Creative (2.0)</span>
          </div>
        </div>

        {/* Structured Output Mode */}
        <div className="bg-[#28292a]/50 p-3.5 rounded-xl border border-[#3c4043]/60 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-medium text-white text-xs">Structured Output (JSON)</span>
            </div>
            <p className="text-[11px] text-[#9aa0a6] mt-0.5">Force responses to adhere to valid JSON</p>
          </div>
          <button
            type="button"
            onClick={() => updateParam('jsonMode', !params.jsonMode)}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
              params.jsonMode ? 'bg-[#a8c7fa]' : 'bg-[#3c4043]'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-[#131314] transform transition-transform ${
                params.jsonMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Advanced Parameters Accordion */}
        <div className="border border-[#3c4043] rounded-xl overflow-hidden bg-[#28292a]/30">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="w-full p-3 flex items-center justify-between text-xs font-medium text-white hover:bg-[#28292a] transition"
          >
            <div className="flex items-center space-x-2">
              <SlidersHorizontal className="w-4 h-4 text-[#a8c7fa]" />
              <span>Advanced Settings</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#9aa0a6] transform transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
          </button>

          {showAdvanced && (
            <div className="p-3 border-t border-[#3c4043] space-y-4 bg-[#181819]/50">
              {/* Top P */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#9aa0a6]">Top P (Nucleus Sampling)</span>
                  <span className="font-mono text-[#a8c7fa]">{params.topP}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={params.topP}
                  onChange={(e) => updateParam('topP', parseFloat(e.target.value))}
                  className="w-full h-1 bg-[#3c4043] rounded-lg appearance-none cursor-pointer accent-[#a8c7fa]"
                />
              </div>

              {/* Top K */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#9aa0a6]">Top K</span>
                  <span className="font-mono text-[#a8c7fa]">{params.topK}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  step="1"
                  value={params.topK}
                  onChange={(e) => updateParam('topK', parseInt(e.target.value, 10))}
                  className="w-full h-1 bg-[#3c4043] rounded-lg appearance-none cursor-pointer accent-[#a8c7fa]"
                />
              </div>

              {/* Output Token Limit */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#9aa0a6]">Max Output Tokens</span>
                  <span className="font-mono text-[#a8c7fa]">{params.maxOutputTokens}</span>
                </div>
                <input
                  type="range"
                  min="256"
                  max="8192"
                  step="256"
                  value={params.maxOutputTokens}
                  onChange={(e) => updateParam('maxOutputTokens', parseInt(e.target.value, 10))}
                  className="w-full h-1 bg-[#3c4043] rounded-lg appearance-none cursor-pointer accent-[#a8c7fa]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Safety Settings Accordion */}
        <div className="border border-[#3c4043] rounded-xl overflow-hidden bg-[#28292a]/30">
          <button
            onClick={() => setShowSafety(!showSafety)}
            className="w-full p-3 flex items-center justify-between text-xs font-medium text-white hover:bg-[#28292a] transition"
          >
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-[#a8c7fa]" />
              <span>Safety Settings</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#9aa0a6] transform transition-transform ${showSafety ? 'rotate-180' : ''}`} />
          </button>

          {showSafety && (
            <div className="p-3 border-t border-[#3c4043] space-y-3 bg-[#181819]/50">
              {(['harassment', 'hateSpeech', 'sexuallyExplicit', 'dangerousContent'] as const).map((cat) => (
                <div key={cat} className="space-y-1">
                  <label className="text-[11px] text-[#9aa0a6] capitalize">
                    {cat.replace(/([A-Z])/g, ' $1')}
                  </label>
                  <select
                    value={params.safetySettings[cat]}
                    onChange={(e) => updateSafety(cat, e.target.value)}
                    className="w-full bg-[#28292a] border border-[#3c4043] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#a8c7fa]"
                  >
                    {SAFETY_LEVELS.map((lvl) => (
                      <option key={lvl.value} value={lvl.value}>
                        {lvl.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer / API Key Quick Bar */}
      <div className="p-4 border-t border-[#3c4043] bg-[#181819]">
        <button
          onClick={onOpenApiKeyModal}
          className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition ${
            apiKey
              ? 'bg-[#28292a] border-emerald-500/50 text-emerald-400'
              : 'bg-[#385898]/20 border-[#385898] text-[#a8c7fa] hover:bg-[#385898]/30'
          }`}
        >
          <div className="flex items-center space-x-2 text-xs font-medium">
            <Key className="w-4 h-4" />
            <span>{apiKey ? 'Gemini API Key Active' : 'Set Gemini API Key'}</span>
          </div>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e1e1f] text-[#9aa0a6] border border-[#3c4043]">
            {apiKey ? 'Configured' : 'Get Key'}
          </span>
        </button>
      </div>
    </aside>
  );
}
