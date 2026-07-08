import { useEffect, useState } from "react";
import { ClipboardList, CheckCircle2, XCircle, Clock } from "lucide-react";
import { getHistory } from "../api";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await getHistory();
        setHistory(res.data);
      } catch (err) {
        console.error("Failed to load history:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-surface-900">History</h1>
        <p className="text-surface-500 mt-1">All your reminder logs</p>
      </div>

      <div className="bg-white rounded-2xl border border-surface-100 shadow-sm overflow-hidden">
        {history.length === 0 ? (
          <div className="text-center py-16">
            <ClipboardList size={48} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">No history yet</p>
            <p className="text-surface-400 text-sm mt-1">Logs will appear here after reminders are sent</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-50 border-b border-surface-100">
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">Medicine</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">Date</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">Time</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry, idx) => (
                  <tr key={entry.id} className="border-b border-surface-50 hover:bg-surface-50/50 transition-colors"
                    style={{ animation: `slideUp 0.3s ease-out ${idx * 30}ms backwards` }}>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-surface-800">{entry.medicineName}</p>
                        <p className="text-xs text-surface-400">{entry.dosage}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-surface-600">{entry.date}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 text-surface-600">
                        <Clock size={14} className="text-surface-400" />
                        {entry.time}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                        entry.status === "Taken"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {entry.status === "Taken" ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
