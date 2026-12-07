import { useState, useEffect, useMemo } from "react";
import {
  Truck, Search, Plus, Edit2, Trash2, MoreHorizontal, Check, X, ShieldAlert, CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { suppliersApi, type Supplier } from "@/lib/suppliers-api";

export function SupplierWorkspace() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [confirmUpdate, setConfirmUpdate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Supplier | null>(null);

  const emptySupplier: Omit<Supplier, "_id"> = {
    name: "",
    email: "",
    phone: "",
    trn: "",
    address: "",
    city: "",
    country: "",
    paymentTerms: "",
    isActive: true,
  };

  const [formData, setFormData] = useState(emptySupplier);

  const loadSuppliers = async () => {
    setLoading(true);
    try {
      const data = await suppliersApi.findAll();
      setSuppliers(data);
    } catch (err: any) {
      setFeedbackMsg({ type: "error", text: err.message || "Failed to load suppliers" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const showFeedback = (text: string, type: "success" | "error" = "success") => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((s) =>
      `${s.name} ${s.email || ""} ${s.phone || ""}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [suppliers, query]);

  const stats = useMemo(() => {
    const total = suppliers.length;
    const active = suppliers.filter((s) => s.isActive !== false).length;
    const withContact = suppliers.filter((s) => s.email || s.phone).length;
    return { total, active, withContact };
  }, [suppliers]);

  const handleCreate = async () => {
    try {
      const result = await suppliersApi.create(formData);
      setSuppliers((prev) => [result, ...prev]);
      showFeedback(`Supplier ${formData.name} has been added.`);
      setCreateModalOpen(false);
      setFormData(emptySupplier);
    } catch (err: any) {
      showFeedback(err.message || "Failed to create supplier", "error");
    }
  };

  const handleUpdate = async () => {
    if (!editingSupplier) return;
    try {
      const result = await suppliersApi.update(editingSupplier._id!, formData);
      setSuppliers((prev) => prev.map((s) => (s._id === result._id ? result : s)));
      showFeedback(`Supplier ${formData.name} has been updated.`);
      setEditingSupplier(null);
      setCreateModalOpen(false);
      setFormData(emptySupplier);
    } catch (err: any) {
      showFeedback(err.message || "Failed to update supplier", "error");
    }
  };

  const handleDelete = async (supplierToDelete: Supplier) => {
    try {
      await suppliersApi.remove(supplierToDelete._id!);
      setSuppliers((prev) => prev.filter((s) => s._id !== supplierToDelete._id));
      showFeedback(`Supplier ${supplierToDelete.name} has been removed.`);
    } catch (err: any) {
      showFeedback(err.message || "Failed to delete supplier", "error");
    }
  };

  const openCreateModal = () => {
    setEditingSupplier(null);
    setConfirmUpdate(false);
    setFormData(emptySupplier);
    setCreateModalOpen(true);
  };

  const openEditModal = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setConfirmUpdate(false);
    setFormData(supplier);
    setCreateModalOpen(true);
  };

  const closeModal = () => {
    setCreateModalOpen(false);
    setEditingSupplier(null);
    setConfirmUpdate(false);
    setFormData(emptySupplier);
  };

  return (
    <div className="space-y-4 animate-enter">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Suppliers</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Manage suppliers, contacts and payment terms saved in MongoDB Atlas.
          </p>
        </div>
        <Button onClick={openCreateModal} className="gap-1.5">
          <Plus className="size-4" />
          Add supplier
        </Button>
      </div>

      {/* Feedback banner */}
      {feedbackMsg && (
        <div
          className={`flex items-center gap-2 rounded-lg border p-3 text-xs ${
            feedbackMsg.type === "success"
              ? "border-success/30 bg-success/10 text-success"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          {feedbackMsg.type === "success" ? <CheckCircle2 className="size-4 shrink-0" /> : <ShieldAlert className="size-4 shrink-0" />}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="glass-panel p-4">
          <p className="section-label">Total Suppliers</p>
          <p className="mt-2 font-mono text-2xl font-semibold">{stats.total}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Live suppliers in Atlas</p>
        </div>
        <div className="glass-panel p-4">
          <p className="section-label">Active Suppliers</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-success">{stats.active}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Currently active</p>
        </div>
        <div className="glass-panel p-4">
          <p className="section-label">With Contact</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-primary">{stats.withContact}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Have email or phone</p>
        </div>
      </div>

      {/* Table Section */}
      <section className="glass-panel overflow-hidden">
        <div className="border-b border-border p-3">
          <label className="searchbox flex max-w-md">
            <Search className="size-4" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search suppliers, email or phone..."
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Email</th>
                <th>Phone</th>
                <th>TRN</th>
                <th className="text-right">Payment Terms</th>
                <th className="text-right">Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuppliers.map((s) => (
                <tr key={s._id || s.name}>
                  <td className="font-semibold">{s.name}</td>
                  <td className="font-mono text-[11px]">{s.email || "—"}</td>
                  <td className="font-mono text-[11px]">{s.phone || "—"}</td>
                  <td className="font-mono text-[11px]">{s.trn || "—"}</td>
                  <td className="text-right font-mono text-xs">{s.paymentTerms || "—"}</td>
                  <td className="text-right">
                    <span className={`status ${s.isActive !== false ? "status-success" : "status-neutral"}`}>
                      <span className="size-1.5 rounded-full bg-current" />
                      {s.isActive !== false ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEditModal(s)}>
                        <Edit2 className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:text-destructive"
                        onClick={() => setDeleteTarget(s)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="size-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredSuppliers.length === 0 && (
            <div className="p-10 text-center text-xs text-muted-foreground">
              {query ? "No suppliers match your search." : "No suppliers found. Add your first supplier above."}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground">
          <span>{filteredSuppliers.length} suppliers found</span>
          <span className="font-mono">Live synchronization with MongoDB Atlas</span>
        </div>
      </section>

      {/* Create/Edit Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 bg-overlay/60 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg border border-border shadow-xl w-full max-w-2xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h3 className="text-lg font-semibold">{editingSupplier ? "Edit Supplier" : "Add New Supplier"}</h3>
              <Button variant="ghost" size="sm" onClick={closeModal}>
                <X className="size-4" />
              </Button>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-medium">Supplier Name *</label>
                  <input
                    className="field mt-1"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. ABB Trading LLC"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium">TRN</label>
                  <input
                    className="field mt-1 font-mono"
                    value={formData.trn}
                    onChange={(e) => setFormData({ ...formData, trn: e.target.value })}
                    placeholder="105124689800001"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-medium">Email</label>
                  <input
                    className="field mt-1"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="supplier@example.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium">Phone</label>
                  <input
                    className="field mt-1"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+971 4 123 4567"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium">Address</label>
                <textarea
                  className="field mt-1 min-h-[60px]"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Supplier address..."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-medium">City</label>
                  <input
                    className="field mt-1"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Dubai"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium">Country</label>
                  <input
                    className="field mt-1"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="UAE"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium">Payment Terms</label>
                <input
                  className="field mt-1"
                  value={formData.paymentTerms}
                  onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                  placeholder="Net 30 days, 50% advance..."
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-border p-4">
              {editingSupplier && confirmUpdate ? (
                <>
                  <span className="mr-auto self-center text-xs text-muted-foreground">
                    Confirm saving changes to <strong>{formData.name}</strong>?
                  </span>
                  <Button variant="outline" onClick={() => setConfirmUpdate(false)}>
                    Back
                  </Button>
                  <Button onClick={handleUpdate}>Confirm &amp; Update</Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button onClick={editingSupplier ? () => setConfirmUpdate(true) : handleCreate}>
                    {editingSupplier ? "Review & Update" : "Create"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="glass-panel w-full max-w-md p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold">Confirm Delete Supplier</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{deleteTarget.name}</p>
              </div>
              <button type="button" onClick={() => setDeleteTarget(null)} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-5">
              Are you sure you want to permanently delete <strong className="text-foreground">{deleteTarget.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  const target = deleteTarget;
                  setDeleteTarget(null);
                  await handleDelete(target);
                }}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}