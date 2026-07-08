import { AlertTriangle } from "lucide-react";

/**
 * DeleteConfirmModal - Confirmation dialog before deleting a medicine.
 */
export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, medicineName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl animate-slide-up p-6 text-center">
        <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={28} className="text-red-500" />
        </div>

        <h3 className="text-lg font-bold text-surface-900 mb-2">
          Delete Medicine?
        </h3>
        <p className="text-sm text-surface-500 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-surface-700">{medicineName}</span>?
          This action cannot be undone.
        </p>

        <div className="flex gap-3">
          <button
            id="cancel-delete"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-surface-200 text-surface-600 text-sm font-semibold hover:bg-surface-50 transition-colors"
          >
            Cancel
          </button>
          <button
            id="confirm-delete"
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/25"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
