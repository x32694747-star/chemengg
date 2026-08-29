import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWorkspace from './components/ChatWorkspace';
import CodeExportModal from './components/CodeExportModal';
import ApiKeyModal from './components/ApiKeyModal';

export interface ModelParams {
  model: string;
  temperature: number;
  topP: number;
  topK: number;
  maxOutputTokens: number;
  systemInstruction: string;
  safetySettings: {
    harassment: string;
    hateSpeech: string;
    sexuallyExplicit: string;
    dangerousContent: string;
  };
  jsonMode: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  images?: string[];
  timestamp: Date;
}

export default function App() {
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem('gemini_api_key') || '');
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  const [params, setParams] = useState<ModelParams>({
    model: 'gemini-2.5-flash',
    temperature: 1.0,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    systemInstruction: 'You are a helpful, precise, and intelligent AI assistant powered by Google Gemini.',
    safetySettings: {
      harassment: 'BLOCK_MEDIUM_AND_ABOVE',
      hateSpeech: 'BLOCK_MEDIUM_AND_ABOVE',
      sexuallyExplicit: 'BLOCK_MEDIUM_AND_ABOVE',
      dangerousContent: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    jsonMode: false,
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'user',
      content: 'Write a quick python script to generate fibonacci sequence up to n numbers.',
      timestamp: new Date(),
    },
    {
      id: '2',
      role: 'model',
      content: `Here is a clean Python function to generate the Fibonacci sequence up to \`n\` terms:

\`\`\`python
def fibonacci(n):
    if n <= 0:
        return []
    elif n == 1:
        return [0]

    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq

# Example usage:
print(fibonacci(10))
# Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
\`\`\`

Let me know if you would like to customize or optimize this further!`,
      timestamp: new Date(),
    }
  ]);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('gemini_api_key', key);
    } else {
      localStorage.removeItem('gemini_api_key');
    }
    setIsApiKeyModalOpen(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#131314] text-[#e3e3e3] font-sans">
      {/* Sidebar for Parameter Controls */}
      <Sidebar
        params={params}
        setParams={setParams}
        apiKey={apiKey}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        onOpenCodeExport={() => setIsCodeModalOpen(true)}
      />

      {/* Main Workspace Area */}
      <ChatWorkspace
        params={params}
        setParams={setParams}
        messages={messages}
        setMessages={setMessages}
        apiKey={apiKey}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        onOpenCodeExport={() => setIsCodeModalOpen(true)}
      />

      {/* Code Export Modal */}
      {isCodeModalOpen && (
        <CodeExportModal
          params={params}
          messages={messages}
          onClose={() => setIsCodeModalOpen(false)}
        />
      )}

      {/* API Key Settings Modal */}
      {isApiKeyModalOpen && (
        <ApiKeyModal
          apiKey={apiKey}
          onSave={handleSaveApiKey}
          onClose={() => setIsApiKeyModalOpen(false)}
        />
      )}
    </div>
  );
}
