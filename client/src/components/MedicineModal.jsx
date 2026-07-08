import { X } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * MedicineModal - Add / Edit medicine form (glassmorphic modal).
 */
export default function MedicineModal({ isOpen, onClose, onSubmit, medicine }) {
  const [form, setForm] = useState({
    name: "",
    dosage: "",
    notes: "",
    reminderTime: "",
    startDate: "",
    endDate: "",
  });

  // Pre-fill when editing
  useEffect(() => {
    if (medicine) {
      setForm({
        name: medicine.name || "",
        dosage: medicine.dosage || "",
        notes: medicine.notes || "",
        reminderTime: medicine.reminderTime || "",
        startDate: medicine.startDate || "",
        endDate: medicine.endDate || "",
      });
    } else {
      setForm({
        name: "",
        dosage: "",
        notes: "",
        reminderTime: "",
        startDate: new Date().toISOString().split("T")[0],
        endDate: "",
      });
    }
  }, [medicine, isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  if (!isOpen) return null;

  const isEdit = !!medicine;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="gradient-primary px-6 py-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {isEdit ? "✏️ Edit Medicine" : "💊 Add Medicine"}
          </h2>
          <button
            id="close-medicine-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X size={18} className="text-white" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Medicine Name */}
          <div>
            <label className="block text-sm font-semibold text-surface-700 mb-1.5">
              Medicine Name *
            </label>
            <input
              id="medicine-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. Paracetamol"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
            />
          </div>

          {/* Dosage */}
          <div>
            <label className="block text-sm font-semibold text-surface-700 mb-1.5">
              Dosage *
            </label>
            <input
              id="medicine-dosage"
              type="text"
              name="dosage"
              value={form.dosage}
              onChange={handleChange}
              required
              placeholder="e.g. 500 mg"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-surface-700 mb-1.5">
              Notes
            </label>
            <textarea
              id="medicine-notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any special instructions..."
              rows={2}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm resize-none"
            />
          </div>

          {/* Reminder Time */}
          <div>
            <label className="block text-sm font-semibold text-surface-700 mb-1.5">
              Reminder Time *
            </label>
            <input
              id="medicine-time"
              type="time"
              name="reminderTime"
              value={form.reminderTime}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
            />
          </div>

          {/* Date range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-surface-700 mb-1.5">
                Start Date *
              </label>
              <input
                id="medicine-start-date"
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-surface-700 mb-1.5">
                End Date
              </label>
              <input
                id="medicine-end-date"
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              id="cancel-medicine"
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-surface-200 text-surface-600 text-sm font-semibold hover:bg-surface-50 transition-colors"
            >
              Cancel
            </button>
            <button
              id="submit-medicine"
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-shadow"
            >
              {isEdit ? "Update" : "Add Medicine"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
