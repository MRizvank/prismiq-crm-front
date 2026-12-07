import { useState, useEffect, useMemo } from "react";
import {
  Layers, Search, AlertCircle, Check, X, ShieldAlert, CheckCircle2,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { productsApi, type Product } from "@/lib/products-api";

export function WarehouseWorkspace() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stockData, setStockData] = useState<{
    totalProducts: number;
    totalValue: number;
    lowStock: Product[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsList, stock] = await Promise.all([
        productsApi.findAll(),
        productsApi.getStock(),
      ]);
      setProducts(productsList);
      setStockData(stock);
    } catch (err: any) {
      console.error("Failed to load warehouse data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      `${p.name} ${p.code || ""}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  const lowStockProducts = useMemo(() => {
    if (!stockData) return [];
    return stockData.lowStock || [];
  }, [stockData]);

  const stats = useMemo(() => {
    if (!stockData) return { totalProducts: 0, totalValue: 0, lowStockCount: 0, availableCount: 0 };
    const total = stockData.totalProducts || 0;
    const lowStock = lowStockProducts.length;
    return {
      totalProducts: total,
      totalValue: stockData.totalValue || 0,
      lowStockCount: lowStock,
      availableCount: total - lowStock,
    };
  }, [stockData, lowStockProducts]);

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
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Warehouse & Inventory</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Stock levels, quantity on hand and low stock alerts from MongoDB Atlas.
          </p>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="glass-panel p-4">
          <p className="section-label">Total Products</p>
          <p className="mt-2 font-mono text-2xl font-semibold">{stats.totalProducts}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Unique SKUs</p>
        </div>
        <div className="glass-panel p-4">
          <p className="section-label">Total Value</p>
          <p className="mt-2 font-mono text-2xl font-semibold">
            AED {stockData?.totalValue ? (stockData.totalValue).toLocaleString("en-AE", { minimumFractionDigits: 2 }) : "0"}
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
                  <th className="text-right">Reordering Level</th>
                  <th className="text-right">Value</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((p) => (
                  <tr key={p._id}>
                    <td className="font-semibold">{p.name}</td>
                    <td className="font-mono text-[11px]">{p.code || "—"}</td>
                    <td className="text-right font-mono text-danger">{p.quantityOnHand ?? 0}</td>
                    <td className="text-right font-mono">{p.reorderLevel ?? 0}</td>
                    <td className="text-right font-mono">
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
          <div className="flex items-center justify-between">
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
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p._id}>
                  <td className="font-semibold">{p.name}</td>
                  <td className="font-mono text-[11px] text-muted-foreground">{p.code || "—"}</td>
                  <td className="text-sm">{p.supplierName || p.supplier || "—"}</td>
                  <td className="text-right font-mono">
                    <span className={p.quantityOnHand! <= (p.reorderLevel! || 0) ? "text-danger" : "text-success"}>
                      {p.quantityOnHand ?? 0}
                    </span>
                  </td>
                  <td className="text-right font-mono text-muted-foreground">{p.reservedQty ?? 0}</td>
                  <td className="text-right font-mono">{p.reorderLevel ?? 0}</td>
                  <td className="text-right font-mono">AED {p.price?.toLocaleString("en-AE", { minimumFractionDigits: 2 }) ?? "0"}</td>
                  <td className="text-right font-mono">
                    AED {((p.quantityOnHand ?? 0) * (p.price ?? 0)).toLocaleString("en-AE", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="p-10 text-center text-xs text-muted-foreground">
              {query ? "No products match your search." : "No products found. Add products through Purchases."}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground">
          <span>{filteredProducts.length} products in inventory</span>
          <span className="font-mono">Live synchronization with MongoDB Atlas</span>
        </div>
      </section>
    </div>
  );
}