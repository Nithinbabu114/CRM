import { useState } from 'react';
import { mockChatSessions } from '../mockData';
import { Send, User, Clock, Search } from 'lucide-react';
import { useToast } from '../components/ToastContext';

export default function LiveChatView() {
  const { showToast } = useToast();
  const [sessions, setSessions] = useState(mockChatSessions);
  const [activeSessionId, setActiveSessionId] = useState(sessions[0].id);
  const [inputText, setInputText] = useState('');
  
  const activeSession = sessions.find(s => s.id === activeSessionId);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-[calc(100vh-8rem)] flex">
      {/* Sidebar - Chat List */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-white shrink-0">
        <div className="p-5 border-b border-slate-100 bg-white">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {mockChatSessions.map((session) => (
            <div 
              key={session.id}
              onClick={() => setActiveSessionId(session.id)}
              className={`p-5 border-b border-slate-50 cursor-pointer transition-colors ${
                activeSessionId === session.id ? 'bg-indigo-50/50' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-start mb-1.5">
                <span className="font-semibold text-slate-800 text-sm">{session.customerName}</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {session.messages[session.messages.length - 1]?.timestamp}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-500 truncate pr-4">
                  {session.messages[session.messages.length - 1]?.text}
                </p>
                {session.status === 'Waiting' && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      {activeSession ? (
        <div className="flex-1 flex flex-col bg-slate-50">
          {/* Chat Header */}
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white shadow-sm z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                <User size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{activeSession.customerName}</h3>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors text-xs font-bold uppercase tracking-wider">
                View CRM Profile
              </button>
              <button 
                onClick={() => showToast('Chat resolved and archived.', 'success')}
                className="px-4 py-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                Resolve
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeSession.messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'Agent' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl px-5 py-3 ${
                  msg.sender === 'Agent' 
                    ? 'bg-indigo-600 text-white rounded-br-none shadow-sm' 
                    : 'bg-white text-slate-800 rounded-bl-none shadow-sm border border-slate-200'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-[10px] mt-1.5 flex items-center gap-1 font-mono ${
                    msg.sender === 'Agent' ? 'text-indigo-200' : 'text-slate-400'
                  }`}>
                    <Clock size={10} /> {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-5 border-t border-slate-100 bg-white">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!inputText.trim()) {
                  showToast('Cannot send an empty message.', 'error');
                  return;
                }
                const newSessions = [...sessions];
                const sessionIndex = newSessions.findIndex(s => s.id === activeSessionId);
                if (sessionIndex > -1) {
                  newSessions[sessionIndex].messages.push({
                     id: Date.now().toString(),
                     sender: 'Agent',
                     text: inputText,
                     timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  });
                  setSessions(newSessions);
                }
                setInputText('');
              }}
              className="flex items-center gap-3"
            >
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message to the customer..." 
                className="flex-1 px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
              <button type="submit" className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-slate-400 bg-slate-50">
          <p className="text-sm font-medium">Select a conversation to start chatting.</p>
        </div>
      )}
    </div>
  );
}
