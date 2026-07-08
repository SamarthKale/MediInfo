import { useEffect, useState } from "react";
import { Pill, Bell, Calendar, ClipboardList } from "lucide-react";
import DashboardCard from "../components/DashboardCard";
import { getMedicines, getHistory } from "../api";

export default function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [medRes, histRes] = await Promise.all([
          getMedicines(),
          getHistory(),
        ]);
        setMedicines(medRes.data);
        setHistory(histRes.data);
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // ---- Computed stats ----
  const today = new Date().toISOString().split("T")[0];

  const totalMedicines = medicines.length;

  const todaysReminders = medicines.filter((m) => {
    if (!m.active) return false;
    if (m.startDate && today < m.startDate) return false;
    if (m.endDate && today > m.endDate) return false;
    return true;
  });

  const upcomingMedicines = medicines.filter((m) => {
    return m.startDate && m.startDate > today;
  });

  const recentHistory = history.slice(0, 8);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-surface-900">
          Dashboard
        </h1>
        <p className="text-surface-500 mt-1">
          Your health overview at a glance
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard
          title="Total Medicines"
          value={totalMedicines}
          icon={Pill}
          gradient="gradient-primary"
          delay={0}
        />
        <DashboardCard
          title="Today's Reminders"
          value={todaysReminders.length}
          icon={Bell}
          gradient="gradient-accent"
          delay={100}
        />
        <DashboardCard
          title="Upcoming"
          value={upcomingMedicines.length}
          icon={Calendar}
          gradient="gradient-purple"
          delay={200}
        />
        <DashboardCard
          title="History Logs"
          value={history.length}
          icon={ClipboardList}
          gradient="gradient-warm"
          delay={300}
        />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Medicines */}
        <div className="bg-white rounded-2xl border border-surface-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-surface-100 flex items-center gap-2">
            <Bell size={18} className="text-primary-500" />
            <h2 className="font-semibold text-surface-800">
              Today's Medicines
            </h2>
          </div>
          <div className="p-4">
            {todaysReminders.length === 0 ? (
              <p className="text-center text-surface-400 py-8 text-sm">
                No medicines scheduled for today
              </p>
            ) : (
              <div className="space-y-3">
                {todaysReminders.map((med) => (
                  <div
                    key={med.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-50 hover:bg-primary-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                        <Pill size={18} className="text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-surface-800">
                          {med.name}
                        </p>
                        <p className="text-xs text-surface-400">{med.dosage}</p>
                      </div>
                    </div>
                    <span className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-lg">
                      {med.reminderTime}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent History */}
        <div className="bg-white rounded-2xl border border-surface-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-surface-100 flex items-center gap-2">
            <ClipboardList size={18} className="text-accent-500" />
            <h2 className="font-semibold text-surface-800">Recent History</h2>
          </div>
          <div className="p-4">
            {recentHistory.length === 0 ? (
              <p className="text-center text-surface-400 py-8 text-sm">
                No reminder history yet
              </p>
            ) : (
              <div className="space-y-3">
                {recentHistory.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-50"
                  >
                    <div>
                      <p className="font-semibold text-sm text-surface-800">
                        {entry.medicineName}
                      </p>
                      <p className="text-xs text-surface-400">
                        {entry.date} at {entry.time}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        entry.status === "Taken"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {entry.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
