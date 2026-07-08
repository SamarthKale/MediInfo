import { useEffect, useState } from "react";
import { Send, CheckCircle2, XCircle, User, Hash, RefreshCw } from "lucide-react";
import { getTelegramStatus, connectTelegram } from "../api";

export default function Telegram() {
  const [telegram, setTelegram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showManual, setShowManual] = useState(false);
  const [chatId, setChatId] = useState("");
  const [username, setUsername] = useState("");

  const fetchStatus = async () => {
    try {
      const res = await getTelegramStatus();
      setTelegram(res.data);
    } catch (err) {
      console.error("Failed to load Telegram status:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStatus(); }, []);

  const handleManualConnect = async (e) => {
    e.preventDefault();
    try {
      await connectTelegram({ chatId, username });
      setShowManual(false);
      fetchStatus();
    } catch (err) {
      console.error("Failed to connect:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  const isConnected = telegram?.connected;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-surface-900">Telegram</h1>
        <p className="text-surface-500 mt-1">Connect your Telegram to receive reminders</p>
      </div>

      {/* Status Card */}
      <div className="bg-white rounded-2xl border border-surface-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-100 flex items-center gap-2">
          <Send size={18} className="text-accent-500" />
          <h2 className="font-semibold text-surface-800">Connection Status</h2>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 mb-8">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isConnected ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
              {isConnected ? <CheckCircle2 size={28} /> : <XCircle size={28} />}
            </div>
            <div>
              <p className="text-lg font-bold text-surface-900">{isConnected ? "Connected" : "Not Connected"}</p>
              <p className="text-sm text-surface-400">
                {isConnected ? `Connected on ${new Date(telegram.connectedAt).toLocaleDateString()}` : "Send /connect to your bot"}
              </p>
            </div>
          </div>

          {isConnected && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-50">
                <User size={20} className="text-accent-500" />
                <div>
                  <p className="text-xs text-surface-400">Username</p>
                  <p className="font-semibold text-surface-800">{telegram.username || "—"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-50">
                <Hash size={20} className="text-primary-500" />
                <div>
                  <p className="text-xs text-surface-400">Chat ID</p>
                  <p className="font-semibold text-surface-800 font-mono">{telegram.chatId}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button id="refresh-status" onClick={fetchStatus} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-surface-200 text-surface-600 text-sm font-semibold hover:bg-surface-50 transition-colors">
              <RefreshCw size={16} /> Refresh
            </button>
            <button id="manual-connect-toggle" onClick={() => setShowManual(!showManual)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-surface-200 text-surface-600 text-sm font-semibold hover:bg-surface-50 transition-colors">
              Manual Connect
            </button>
          </div>
        </div>
      </div>

      {/* Manual Connect */}
      {showManual && (
        <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6 animate-slide-up">
          <h3 className="font-semibold text-surface-800 mb-4">Manual Connection</h3>
          <form onSubmit={handleManualConnect} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-surface-700 mb-1.5">Chat ID *</label>
              <input id="manual-chat-id" type="text" value={chatId} onChange={(e) => setChatId(e.target.value)} required placeholder="e.g. 123456789" className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-surface-700 mb-1.5">Username</label>
              <input id="manual-username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. john_doe" className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm" />
            </div>
            <button id="submit-manual-connect" type="submit" className="px-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold shadow-lg shadow-primary-500/25">Connect</button>
          </form>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-gradient-to-r from-accent-50 to-primary-50 rounded-2xl border border-accent-100 p-6">
        <h3 className="font-bold text-surface-800 mb-3">📖 How to Connect</h3>
        <ol className="space-y-2 text-sm text-surface-600 list-decimal list-inside">
          <li>Create a bot via <a href="https://t.me/BotFather" target="_blank" rel="noreferrer" className="text-accent-600 font-semibold underline">@BotFather</a></li>
          <li>Copy the token to your <code className="bg-white px-1.5 py-0.5 rounded text-xs font-mono">.env</code> file</li>
          <li>Open your bot and send <code className="bg-white px-1.5 py-0.5 rounded text-xs font-mono">/connect</code></li>
          <li>You'll receive medicine reminders automatically!</li>
        </ol>
      </div>
    </div>
  );
}
