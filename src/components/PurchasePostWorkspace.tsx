import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, PackageCheck, Search, ShieldAlert, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { InvoiceItem } from "@/lib/invoices-api";
import { purchasePostsApi, type PurchasePost } from "@/lib/purchase-posts-api";

export function PurchasePostWorkspace({
  invoices,
  postedBy,
  onPosted,
  onOpenPo,
  embedded = false,
}: {
  invoices: InvoiceItem[];
  postedBy?: string;
  onPosted: (poNo: string, summary: string) => void;
  onOpenPo: (po: InvoiceItem) => void;
  embedded?: boolean;
}) {
  const [posts, setPosts] = useState<PurchasePost[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selectedPo, setSelectedPo] = useState<InvoiceItem | null>(null);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const data = await purchasePostsApi.findAll();
      setPosts(data);
    } catch (err: any) {
      setFeedback({ type: "error", text: err.message || "Failed to load purchase posts" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const purchaseOrders = useMemo(
    () => invoices.filter((i) => i.kind === "Purchase Order"),
    [invoices],
  );

  const pendingPos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return purchaseOrders.filter((po) => {
      if (po.status === "Posted") return false;
      if (!q) return true;
      return `${po.no} ${po.customer}`.toLowerCase().includes(q);
    });
  }, [purchaseOrders, query]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) =>
      `${p.postNumber} ${p.poNumber} ${p.supplierName}`.toLowerCase().includes(q),
    );
  }, [posts, query]);

  const totalUnitsPosted = useMemo(
    () => posts.reduce((sum, p) => sum + p.items.reduce((s, it) => s + (it.qty || 0), 0), 0),
    [posts],
  );

  const handleConfirmPost = async () => {
    if (!selectedPo) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await purchasePostsApi.postPo({
        poIdOrNo: selectedPo._id || selectedPo.no,
        ...(notes.trim() ? { notes: notes.trim() } : {}),
        ...(postedBy ? { postedBy } : {}),
      });
      const summary = `Posted ${selectedPo.no} (${res.purchasePost.postNumber}): ${res.productsUpdated} updated, ${res.productsCreated} created in Warehouse.`;
      setFeedback({ type: "success", text: summary });
      setPosts((prev) => [res.purchasePost, ...prev]);
      setSelectedPo(null);
      setNotes("");
      onPosted(selectedPo.no, summary);
    } catch (err: any) {
      setFeedback({ type: "error", text: err.message || "Failed to post PO" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 animate-enter">
      {!embedded && (
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">Purchase Post</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Receive Purchase Orders and post their line items directly into Warehouse inventory.
            </p>
          </div>
          <label className="searchbox w-full sm:w-72">
            <Search className="size-4" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PO number or supplier..."
            />
          </label>
        </div>
      )}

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

      <div className="grid gap-3 md:grid-cols-3">
        <div className="glass-panel p-4">
          <p className="text-[11px] font-semibold uppercase text-muted-foreground">Pending POs to Post</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-primary">{pendingPos.length}</p>
        </div>
        <div className="glass-panel p-4">
          <p className="text-[11px] font-semibold uppercase text-muted-foreground">Posted Receipts</p>
          <p className="mt-2 font-mono text-2xl font-semibold">{posts.length}</p>
        </div>
        <div className="glass-panel p-4">
          <p className="text-[11px] font-semibold uppercase text-muted-foreground">Units Added to Warehouse</p>
          <p className="mt-2 font-mono text-2xl font-semibold">{totalUnitsPosted}</p>
        </div>
      </div>

      {/* Pending POs Ready to Post */}
      <section className="glass-panel overflow-hidden">
        <div className="border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold">Pending Purchase Orders (Ready to Post)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>PO Number</th>
                <th>Supplier</th>
                <th>Date</th>
                <th className="text-right">Items</th>
                <th className="text-right">Amount (AED)</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {pendingPos.map((po) => (
                <tr key={po.no} onClick={() => onOpenPo(po)}>
                  <td className="font-mono text-[11px] font-semibold text-primary">{po.no}</td>
                  <td className="font-medium">{po.customer}</td>
                  <td className="font-mono text-[11px] text-muted-foreground">{po.date}</td>
                  <td className="text-right font-mono text-[11px]">{po.lines?.length ?? 0}</td>
                  <td className="tnum text-right font-mono font-semibold">
                    {new Intl.NumberFormat("en-AE", { minimumFractionDigits: 2 }).format(po.amount || 0)}
                  </td>
                  <td className="text-right" onClick={(e) => e.stopPropagation()}>
                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedPo(po);
                        setNotes("");
                      }}
                    >
                      <PackageCheck className="size-3.5" />
                      Post PO
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pendingPos.length === 0 && (
            <div className="p-8 text-center text-xs text-muted-foreground">
              No pending Purchase Orders to post.
            </div>
          )}
        </div>
      </section>

      {/* Posted History */}
      <section className="glass-panel overflow-hidden">
        <div className="border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold">Posted Purchase History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Post #</th>
                <th>PO Number</th>
                <th>Supplier</th>
                <th>Posted Date</th>
                <th className="text-right">Items</th>
                <th className="text-right">Total Qty</th>
                <th className="text-right">Posted By</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((p) => (
                <tr key={p._id}>
                  <td className="font-mono text-[11px] font-semibold text-primary">{p.postNumber}</td>
                  <td className="font-mono text-[11px]">{p.poNumber}</td>
                  <td className="font-medium">{p.supplierName}</td>
                  <td className="font-mono text-[11px] text-muted-foreground">{p.postedDate}</td>
                  <td className="text-right font-mono text-[11px]">{p.items.length}</td>
                  <td className="text-right font-mono font-semibold">
                    {p.items.reduce((s, it) => s + (it.qty || 0), 0)}
                  </td>
                  <td className="text-right text-xs text-muted-foreground">{p.postedBy || "System"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && filteredPosts.length === 0 && (
            <div className="p-8 text-center text-xs text-muted-foreground">
              No Purchase Orders have been posted to the warehouse yet.
            </div>
          )}
        </div>
      </section>

      {/* Confirm Post Modal */}
      {selectedPo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="glass-panel w-full max-w-lg overflow-hidden p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold">Post Purchase Order to Warehouse</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  PO <span className="font-mono font-semibold text-foreground">{selectedPo.no}</span> · {selectedPo.customer}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedPo(null)} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-52 overflow-y-auto rounded-md border border-border">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Product</th>
                    <th className="text-right">Qty</th>
                    <th className="text-right">Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedPo.lines || []).map((ln, idx) => (
                    <tr key={idx}>
                      <td className="font-mono text-[11px]">{ln.code || "AUTO"}</td>
                      <td>{ln.desc}</td>
                      <td className="text-right font-mono font-semibold">{ln.qty}</td>
                      <td className="text-right text-xs">{ln.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <label className="text-xs font-medium">Receiving Notes (optional)</label>
              <input
                className="field mt-1"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Verified quantity & condition on arrival"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button variant="outline" onClick={() => setSelectedPo(null)} disabled={submitting}>
                Cancel
              </Button>
              <Button onClick={handleConfirmPost} disabled={submitting}>
                <PackageCheck className="size-4" />
                {submitting ? "Posting..." : "Confirm & Add to Warehouse"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
