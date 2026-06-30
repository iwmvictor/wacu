export default function ProductCardSkeleton() {
  return (
    <div style={{ borderRadius: "var(--r-lg)", background: "var(--card)", border: "1px solid var(--border)", overflow: "hidden" }}>
      <div className="skeleton" style={{ aspectRatio: "4/3", borderRadius: 0 }} />
      <div style={{ padding: "0.85rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <div className="skeleton" style={{ height: "10px", width: "40%", borderRadius: "3px" }} />
        <div className="skeleton" style={{ height: "14px", width: "80%", borderRadius: "4px" }} />
        <div className="skeleton" style={{ height: "14px", width: "55%", borderRadius: "4px" }} />
      </div>
    </div>
  );
}
