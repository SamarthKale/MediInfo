import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Pill, Search } from "lucide-react";
import MedicineModal from "../components/MedicineModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import { getMedicines, addMedicine, updateMedicine, deleteMedicine } from "../api";

export default function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editMedicine, setEditMedicine] = useState(null);

  // Delete confirmation state
  const [showDelete, setShowDelete] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ---- Fetch medicines ----
  const fetchMedicines = async () => {
    try {
      const res = await getMedicines();
      setMedicines(res.data);
    } catch (err) {
      console.error("Failed to load medicines:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // ---- Add / Edit handler ----
  const handleSubmit = async (formData) => {
    try {
      if (editMedicine) {
        await updateMedicine(editMedicine.id, formData);
      } else {
        await addMedicine(formData);
      }
      setShowModal(false);
      setEditMedicine(null);
      fetchMedicines();
    } catch (err) {
      console.error("Failed to save medicine:", err);
    }
  };

  // ---- Delete handler ----
  const handleDelete = async () => {
    try {
      await deleteMedicine(deleteTarget.id);
      setShowDelete(false);
      setDeleteTarget(null);
      fetchMedicines();
    } catch (err) {
      console.error("Failed to delete medicine:", err);
    }
  };

  // ---- Filtered medicines ----
  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-surface-900">
            Medicines
          </h1>
          <p className="text-surface-500 mt-1">
            Manage your medicine schedule
          </p>
        </div>
        <button
          id="add-medicine-btn"
          onClick={() => {
            setEditMedicine(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-shadow"
        >
          <Plus size={18} />
          Add Medicine
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400"
        />
        <input
          id="search-medicines"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medicines..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-surface-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-surface-100 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Pill size={48} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">No medicines found</p>
            <p className="text-surface-400 text-sm mt-1">
              Click "Add Medicine" to get started
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-50 border-b border-surface-100">
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">
                    Medicine
                  </th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">
                    Dosage
                  </th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600 hidden md:table-cell">
                    Notes
                  </th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600">
                    Time
                  </th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600 hidden lg:table-cell">
                    Start Date
                  </th>
                  <th className="text-left px-6 py-3.5 font-semibold text-surface-600 hidden lg:table-cell">
                    End Date
                  </th>
                  <th className="text-right px-6 py-3.5 font-semibold text-surface-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((med, idx) => (
                  <tr
                    key={med.id}
                    className="border-b border-surface-50 hover:bg-primary-50/30 transition-colors"
                    style={{
                      animation: `slideUp 0.3s ease-out ${idx * 50}ms backwards`,
                    }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                          <Pill size={16} className="text-white" />
                        </div>
                        <span className="font-semibold text-surface-800">
                          {med.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-surface-600">{med.dosage}</td>
                    <td className="px-6 py-4 text-surface-400 hidden md:table-cell max-w-[200px] truncate">
                      {med.notes || "—"}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg text-xs">
                        {med.reminderTime}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-surface-500 hidden lg:table-cell">
                      {med.startDate}
                    </td>
                    <td className="px-6 py-4 text-surface-500 hidden lg:table-cell">
                      {med.endDate || "—"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditMedicine(med);
                            setShowModal(true);
                          }}
                          className="p-2 rounded-lg text-surface-400 hover:text-accent-600 hover:bg-accent-50 transition-colors"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteTarget(med);
                            setShowDelete(true);
                          }}
                          className="p-2 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <MedicineModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditMedicine(null);
        }}
        onSubmit={handleSubmit}
        medicine={editMedicine}
      />

      <DeleteConfirmModal
        isOpen={showDelete}
        onClose={() => {
          setShowDelete(false);
          setDeleteTarget(null);
        }}
        onConfirm={handleDelete}
        medicineName={deleteTarget?.name}
      />
    </div>
  );
}
