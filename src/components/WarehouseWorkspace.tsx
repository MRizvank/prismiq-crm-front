import { useState, useEffect, useMemo } from "react";
import {
  Layers,
  Search,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  X,
  Edit2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { productsApi, type Product } from "@/lib/products-api";

type ProductForm = {
  name: string;
  code: string;
  unit: string;
  quantityOnHand: number;
  reorderLevel: number;
  price: number;
  supplierName: string;
  description: string;
};

const emptyProductForm: ProductForm = {
  name: "",
  code: "",
  unit: "NOS",
  quantityOnHand: 0,
  reorderLevel: 5,
  price: 0,
  supplierName: "",
  description: "",
};

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

export function WarehouseWorkspace() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stockData, setStockData] = useState<{
    totalProducts: number;
    totalValue: number;
    lowStock: Product[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductForm>(emptyProductForm);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmSave, setConfirmSave] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const showFeedback = (text: string, type: "success" | "error" = "success") => {
    setFeedback({ type, text });
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsList, stock] = await Promise.all([
        productsApi.findAll(),
        productsApi.getStock(),
      ]);
      setProducts(productsList);
      setStockData(stock);
    } catch (err: unknown) {
      console.error("Failed to load warehouse data:", err);
      showFeedback(getErrorMessage(err, "Failed to load warehouse data"), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      `${p.name} ${p.code || ""} ${p.supplierName || ""}`.toLowerCase().includes(query.toLowerCase()),
    );
  }, [products, query]);

  const lowStockProducts = useMemo(() => {
    if (!stockData) return [];
    return stockData.lowStock || [];
  }, [stockData]);

  const stats = useMemo(() => {
    const totalQuantity = products.reduce((sum, p) => sum + (Number(p.quantityOnHand) || 0), 0);
    if (!stockData) {
      return { totalProducts: 0, totalQuantity, totalValue: 0, lowStockCount: 0, availableCount: 0 };
    }
    const total = stockData.totalProducts || 0;
    const lowStock = lowStockProducts.length;
    return {
      totalProducts: total,
      totalQuantity,
      totalValue: stockData.totalValue || 0,
      lowStockCount: lowStock,
      availableCount: total - lowStock,
    };
  }, [products, stockData, lowStockProducts]);

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name || "",
      code: p.code || "",
      unit: p.unit || "NOS",
      quantityOnHand: Number(p.quantityOnHand) || 0,
      reorderLevel: Number(p.reorderLevel) || 0,
      price: Number(p.price) || 0,
      supplierName: p.supplierName || "",
      description: p.description || "",
    });
    setFormError(null);
    setConfirmSave(false);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
    setFormError(null);
    setConfirmSave(false);
  };

  const handleRequestConfirmSave = () => {
    if (!formData.name.trim()) {
      setFormError("Product name is required.");
      return;
    }
    setFormError(null);
    setConfirmSave(true);
  };

  const handleConfirmedSave = async () => {
    if (!editingProduct?._id) return;
    setSubmitting(true);
    setFormError(null);
    try {
      const payload = {
        name: formData.name.trim(),
        ...(formData.code.trim() ? { code: formData.code.trim() } : {}),
        unit: formData.unit.trim() || "NOS",
        quantityOnHand: Number(formData.quantityOnHand) || 0,
        reorderLevel: Number(formData.reorderLevel) || 0,
        price: Number(formData.price) || 0,
        ...(formData.supplierName.trim() ? { supplierName: formData.supplierName.trim() } : {}),
        ...(formData.description.trim() ? { description: formData.description.trim() } : {}),
      };

      await productsApi.update(editingProduct._id, payload);
      showFeedback(`Updated product "${payload.name}" in warehouse.`);
      closeModal();
      await loadData();
    } catch (err: unknown) {
      setFormError(getErrorMessage(err, "Failed to update product"));
      setConfirmSave(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget?._id) return;
    setDeleting(true);
    try {
      await productsApi.remove(deleteTarget._id);
      showFeedback(`Deleted product "${deleteTarget.name}" from warehouse.`);
      setDeleteTarget(null);
      await loadData();
    } catch (err: unknown) {
      showFeedback(getErrorMessage(err, "Failed to delete product"), "error");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-enter">
        <div className="glass-panel p-8 text-center">
          <Layers className="mx-auto mb-2 h-8 w-8 text-muted-foreground animate-pulse" />
          <p className="text-muted-foreground">Loading warehouse inventory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-enter">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Warehouse &amp; Inventory</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Stock levels, quantity on hand and low stock alerts from MongoDB Atlas. Products are added via Purchase Post.
          </p>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center justify-between rounded-md border px-3 py-2 text-xs ${
            feedback.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
              : "border-red-500/30 bg-red-500/10 text-red-700"
          }`}
        >
          <span className="flex items-center gap-2">
            {feedback.type === "success" ? <CheckCircle2 className="size-4" /> : <ShieldAlert className="size-4" />}
            {feedback.text}
          </span>
          <button type="button" onClick={() => setFeedback(null)} className="opacity-70 hover:opacity-100">
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="glass-panel p-4">
          <p className="section-label">Total Products</p>
          <p className="mt-2 font-mono text-2xl font-semibold">{stats.totalProducts}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Unique SKUs</p>
        </div>
        <div className="glass-panel p-4">
          <p className="section-label">Total Quantity</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-primary">
            {stats.totalQuantity.toLocaleString("en-AE")}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">Total units on hand</p>
        </div>
        <div className="glass-panel p-4">
          <p className="section-label">Total Value</p>
          <p className="mt-2 font-mono text-2xl font-semibold">
            AED {stockData?.totalValue ? stockData.totalValue.toLocaleString("en-AE", { minimumFractionDigits: 2 }) : "0"}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">Current inventory value</p>
        </div>
        <div className="glass-panel p-4 border-destructive/30">
          <p className="section-label">Low Stock Alerts</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-destructive">{stats.lowStockCount}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Below reorder level</p>
        </div>
        <div className="glass-panel p-4">
          <p className="section-label">Available</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-success">{stats.availableCount}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Above minimum levels</p>
        </div>
      </div>

      {/* Low Stock Alerts Section */}
      {lowStockProducts.length > 0 && (
        <section className="glass-panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <h3 className="text-lg font-semibold">Low Stock Alerts</h3>
            </div>
            <span className="text-xs text-muted-foreground">{lowStockProducts.length} items</span>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Code</th>
                  <th className="text-right">Qty on Hand</th>
                  <th className="text-right">Reorder Level</th>
                  <th className="text-right">Value</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((p) => (
                  <tr key={p._id}>
                    <td className="font-semibold">{p.name}</td>
                    <td className="font-mono text-[11px]">{p.code || "—"}</td>
                    <td className="tnum text-right font-mono text-danger">{p.quantityOnHand ?? 0}</td>
                    <td className="tnum text-right font-mono">{p.reorderLevel ?? 0}</td>
                    <td className="tnum text-right font-mono">
                      AED {((p.quantityOnHand ?? 0) * (p.price ?? 0)).toLocaleString("en-AE", { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Products Inventory Table */}
      <section className="glass-panel overflow-hidden">
        <div className="border-b border-border p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xs font-semibold">All Products (MongoDB Atlas)</h3>
            <label className="searchbox flex min-w-64">
              <Search className="size-4" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
              />
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Code</th>
                <th>Supplier</th>
                <th className="text-right">Qty on Hand</th>
                <th className="text-right">Reserved</th>
                <th className="text-right">Reorder Level</th>
                <th className="text-right">Unit Price</th>
                <th className="text-right">Value</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p._id}>
                  <td className="font-semibold">{p.name}</td>
                  <td className="font-mono text-[11px] text-muted-foreground">{p.code || "—"}</td>
                  <td className="text-sm">{p.supplierName || p.supplier || "—"}</td>
                  <td className="tnum text-right font-mono">
                    <span className={(p.quantityOnHand ?? 0) <= (p.reorderLevel ?? 0) ? "text-danger" : "text-success"}>
                      {p.quantityOnHand ?? 0}
                    </span>
                  </td>
                  <td className="tnum text-right font-mono text-muted-foreground">{p.reservedQty ?? 0}</td>
                  <td className="tnum text-right font-mono">{p.reorderLevel ?? 0}</td>
                  <td className="tnum text-right font-mono">
                    AED {p.price?.toLocaleString("en-AE", { minimumFractionDigits: 2 }) ?? "0.00"}
                  </td>
                  <td className="tnum text-right font-mono">
                    AED {((p.quantityOnHand ?? 0) * (p.price ?? 0)).toLocaleString("en-AE", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => openEditModal(p)} title="Edit product">
                        <Edit2 className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:text-destructive"
                        onClick={() => setDeleteTarget(p)}
                        title="Delete product"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="p-10 text-center text-xs text-muted-foreground">
              {query ? "No products match your search." : "No products found. Add products through Purchases → Purchase Post."}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground">
          <span>{filteredProducts.length} products in inventory</span>
          <span className="font-mono">Live synchronization with MongoDB Atlas</span>
        </div>
      </section>

      {/* Edit Product Modal with Confirmation */}
      {modalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="glass-panel w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h3 className="text-base font-semibold">Edit Warehouse Product</h3>
              <button type="button" onClick={closeModal} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            </div>

            {!confirmSave ? (
              <div className="p-4 space-y-3">
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium">Product Name *</label>
                    <input
                      className="field mt-1"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Industrial Drill Machine"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium">Product Code (SKU)</label>
                    <input
                      className="field mt-1 font-mono"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="Auto-generated if empty"
                    />
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <div>
                    <label className="text-xs font-medium">Qty on Hand</label>
                    <input
                      type="number"
                      className="field mt-1 font-mono"
                      value={formData.quantityOnHand}
                      onChange={(e) => setFormData({ ...formData, quantityOnHand: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium">Reorder Level</label>
                    <input
                      type="number"
                      className="field mt-1 font-mono"
                      value={formData.reorderLevel}
                      onChange={(e) => setFormData({ ...formData, reorderLevel: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium">Unit</label>
                    <input
                      className="field mt-1"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="NOS"
                    />
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium">Unit Price (AED)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="field mt-1 font-mono"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium">Supplier Name</label>
                    <input
                      className="field mt-1"
                      value={formData.supplierName}
                      onChange={(e) => setFormData({ ...formData, supplierName: e.target.value })}
                      placeholder="e.g. Global Tech Supplies"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium">Description</label>
                  <textarea
                    className="field mt-1 min-h-[56px]"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Product specifications..."
                  />
                </div>

                {formError && <p className="text-xs font-medium text-red-600">{formError}</p>}

                <div className="flex justify-end gap-2 border-t border-border pt-3">
                  <Button variant="outline" onClick={closeModal}>Cancel</Button>
                  <Button onClick={handleRequestConfirmSave}>Review &amp; Update</Button>
                </div>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                <p className="text-xs text-muted-foreground">
                  Please confirm you want to update this warehouse product with the details below:
                </p>
                <div className="rounded-md border border-border bg-muted/20 p-3 text-xs space-y-1">
                  <div><span className="text-muted-foreground">Name:</span> <strong>{formData.name}</strong></div>
                  <div><span className="text-muted-foreground">Code:</span> <span className="font-mono">{formData.code || "Auto-generated"}</span></div>
                  <div><span className="text-muted-foreground">Quantity:</span> <strong className="font-mono">{formData.quantityOnHand} {formData.unit || "NOS"}</strong></div>
                  <div><span className="text-muted-foreground">Unit Price:</span> <span className="font-mono">AED {formData.price.toFixed(2)}</span></div>
                </div>
                {formError && <p className="text-xs font-medium text-red-600">{formError}</p>}
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setConfirmSave(false)} disabled={submitting}>
                    Back
                  </Button>
                  <Button onClick={handleConfirmedSave} disabled={submitting}>
                    {submitting ? "Updating..." : "Confirm & Update"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="glass-panel w-full max-w-md p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold">Confirm Delete Product</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {deleteTarget.name} {deleteTarget.code ? `(${deleteTarget.code})` : ""}
                </p>
              </div>
              <button type="button" onClick={() => setDeleteTarget(null)} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-5">
              Are you sure you want to permanently delete <strong className="text-foreground">{deleteTarget.name}</strong> from the warehouse inventory? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleConfirmDelete} disabled={deleting}>
                {deleting ? "Deleting..." : "Confirm Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
