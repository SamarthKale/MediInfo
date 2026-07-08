/**
 * DashboardCard - Reusable metric card with gradient background and icon.
 */
export default function DashboardCard({ title, value, icon: Icon, gradient, delay = 0 }) {
  return (
    <div
      className="card-hover rounded-2xl p-6 text-white shadow-lg animate-slide-up"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "backwards",
      }}
    >
      <div className={`rounded-2xl p-6 ${gradient}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white/80">{title}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            {Icon && <Icon size={24} />}
          </div>
        </div>
      </div>
    </div>
  );
}
