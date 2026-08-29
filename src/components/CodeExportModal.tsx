import React, { useState } from 'react';
import { ModelParams, Message } from '../App';
import { X, Copy, Check, Code, Terminal, FileCode } from 'lucide-react';

interface CodeExportModalProps {
  params: ModelParams;
  messages: Message[];
  onClose: () => void;
}

export default function CodeExportModal({
  params,
  messages,
  onClose,
}: CodeExportModalProps) {
  const [activeTab, setActiveTab] = useState<'python' | 'javascript' | 'curl'>('python');
  const [copied, setCopied] = useState(false);

  const lastUserPrompt = [...messages].reverse().find((m) => m.role === 'user')?.content || 'Hello Gemini!';

  const getPythonCode = () => {
    return `import google.generativeai as genai

genai.configure(api_key="YOUR_GEMINI_API_KEY")

generation_config = {
    "temperature": ${params.temperature},
    "top_p": ${params.topP},
    "top_k": ${params.topK},
    "max_output_tokens": ${params.maxOutputTokens},
    "response_mime_type": "${params.jsonMode ? 'application/json' : 'text/plain'}",
}

safety_settings = [
    {
        "category": "HARM_CATEGORY_HARASSMENT",
        "threshold": "${params.safetySettings.harassment}"
    },
    {
        "category": "HARM_CATEGORY_HATE_SPEECH",
        "threshold": "${params.safetySettings.hateSpeech}"
    },
    {
        "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        "threshold": "${params.safetySettings.sexuallyExplicit}"
    },
    {
        "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
        "threshold": "${params.safetySettings.dangerousContent}"
    },
]

model = genai.GenerativeModel(
    model_name="${params.model}",
    generation_config=generation_config,
    safety_settings=safety_settings,
    system_instruction="""${params.systemInstruction}""",
)

response = model.generate_content("""${lastUserPrompt.replace(/"""/g, '"""')}""")

print(response.text)
`;
  };

  const getJsCode = () => {
    return `import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "${params.model}",
  systemInstruction: "${params.systemInstruction.replace(/"/g, '\\"')}",
  generationConfig: {
    temperature: ${params.temperature},
    topP: ${params.topP},
    topK: ${params.topK},
    maxOutputTokens: ${params.maxOutputTokens},
    responseMimeType: "${params.jsonMode ? 'application/json' : 'text/plain'}",
  },
});

async function run() {
  const prompt = "${lastUserPrompt.replace(/"/g, '\\"').replace(/\n/g, '\\n')}";
  const result = await model.generateContent(prompt);
  console.log(result.response.text());
}

run();
`;
  };

  const getCurlCode = () => {
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: lastUserPrompt }],
        },
      ],
      systemInstruction: params.systemInstruction
        ? {
            parts: [{ text: params.systemInstruction }],
          }
        : undefined,
      generationConfig: {
        temperature: params.temperature,
        topP: params.topP,
        topK: params.topK,
        maxOutputTokens: params.maxOutputTokens,
        responseMimeType: params.jsonMode ? 'application/json' : 'text/plain',
      },
    };

    return `curl "https://generativelanguage.googleapis.com/v1beta/models/${params.model}:generateContent?key=$GEMINI_API_KEY" \\
  -H 'Content-Type: application/json' \\
  -X POST \\
  -d '${JSON.stringify(payload, null, 2)}'`;
  };

  const currentCode =
    activeTab === 'python'
      ? getPythonCode()
      : activeTab === 'javascript'
      ? getJsCode()
      : getCurlCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1e1e1f] border border-[#3c4043] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">

        {/* Modal Header */}
        <div className="p-4 border-b border-[#3c4043] flex items-center justify-between bg-[#28292a]">
          <div className="flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-[#a8c7fa]" />
            <h2 className="font-semibold text-white text-base">Export Prompt Code</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#9aa0a6] hover:text-white hover:bg-[#3c4043] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center space-x-2 px-4 pt-3 border-b border-[#3c4043] bg-[#1e1e1f]">
          <button
            onClick={() => setActiveTab('python')}
            className={`px-4 py-2 text-xs font-medium rounded-t-lg border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'python'
                ? 'border-[#a8c7fa] text-[#a8c7fa] bg-[#28292a]'
                : 'border-transparent text-[#9aa0a6] hover:text-white'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Python SDK</span>
          </button>
          <button
            onClick={() => setActiveTab('javascript')}
            className={`px-4 py-2 text-xs font-medium rounded-t-lg border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'javascript'
                ? 'border-[#a8c7fa] text-[#a8c7fa] bg-[#28292a]'
                : 'border-transparent text-[#9aa0a6] hover:text-white'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>JavaScript (Node.js)</span>
          </button>
          <button
            onClick={() => setActiveTab('curl')}
            className={`px-4 py-2 text-xs font-medium rounded-t-lg border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === 'curl'
                ? 'border-[#a8c7fa] text-[#a8c7fa] bg-[#28292a]'
                : 'border-transparent text-[#9aa0a6] hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>cURL / REST API</span>
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4 flex-1 overflow-y-auto bg-[#131314] relative">
          <button
            onClick={handleCopy}
            className="absolute top-6 right-6 px-3 py-1.5 rounded-lg bg-[#28292a] hover:bg-[#38393b] text-xs font-medium text-[#a8c7fa] border border-[#3c4043] flex items-center space-x-1.5 transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>

          <pre className="p-4 text-xs font-mono text-emerald-300 leading-relaxed overflow-x-auto select-all">
            <code>{currentCode}</code>
          </pre>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#3c4043] bg-[#1e1e1f] flex items-center justify-between text-xs text-[#9aa0a6]">
          <span>Get your Gemini API Key from Google AI Studio console</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#385898] hover:bg-[#2b4478] text-white font-medium rounded-lg transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
