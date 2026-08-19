import React from 'react';
import { Mail, Trash2, CheckCircle2, MailOpen, Clock, User, Reply } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const AdminMessages = () => {
  const { messages, markMessageRead, deleteMessage } = usePortfolio();

  const handleToggleRead = async (id) => {
    await markMessageRead(id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this message permanently?')) {
      await deleteMessage(id);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Contact Messages Inbox</h2>
        <p className="text-xs text-slate-500">Inquiries and messages submitted by portfolio visitors.</p>
      </div>

      <div className="space-y-4">
        {messages && messages.length > 0 ? (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-6 rounded-3xl border transition-all space-y-3 ${
                msg.read
                  ? 'bg-white border-slate-200 shadow-2xs'
                  : 'bg-indigo-50/70 border-indigo-200 shadow-md'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${msg.read ? 'bg-slate-100 text-slate-500' : 'bg-indigo-600 text-white'}`}>
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{msg.name}</h3>
                    <a href={`mailto:${msg.email}`} className="text-xs text-indigo-600 hover:underline">
                      {msg.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>

                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Portfolio Inquiry')}`}
                    className="px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1 shadow-2xs"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </a>

                  {!msg.read && (
                    <button
                      onClick={() => handleToggleRead(msg.id)}
                      className="px-3 py-1 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-2xs"
                    >
                      Mark Read
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                    title="Delete Message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {msg.subject && (
                <p className="text-xs font-bold text-slate-800">
                  Subject: <span className="text-indigo-600">{msg.subject}</span>
                </p>
              )}

              <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {msg.message}
              </p>
            </div>
          ))
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 space-y-2">
            <MailOpen className="w-12 h-12 mx-auto text-slate-300" />
            <p className="font-semibold text-slate-600">No messages in inbox.</p>
          </div>
        )}
      </div>

    </div>
  );
};
