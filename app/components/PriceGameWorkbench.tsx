import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { BRANDS } from "~/data/brands";
import { CouponCopyButton } from "./CouponCopyButton";
import { Magnet } from "./reactbits/Magnet";

type SortMode = "editorial" | "price-asc" | "price-desc" | "data-desc" | "unit-asc";

export function PriceGameWorkbench() {
  const minPrice = Math.min(...BRANDS.map((b) => b.priceMonthly));
  const maxPrice = Math.max(...BRANDS.map((b) => b.priceMonthly));
  const minDataBound = Math.min(...BRANDS.map((b) => b.dataGB));
  const maxDataBound = Math.max(...BRANDS.map((b) => b.dataGB));

  const [maxBudget, setMaxBudget] = useState<number>(maxPrice);
  const [minData, setMinData] = useState<number>(minDataBound);
  const [sortMode, setSortMode] = useState<SortMode>("editorial");

  const filtered = useMemo(() => {
    const list = BRANDS.filter((b) => b.priceMonthly <= maxBudget && b.dataGB >= minData);
    const copy = [...list];
    if (sortMode === "editorial") copy.sort((a, b) => a.rank - b.rank);
    if (sortMode === "price-asc") copy.sort((a, b) => a.priceMonthly - b.priceMonthly || a.rank - b.rank);
    if (sortMode === "price-desc") copy.sort((a, b) => b.priceMonthly - a.priceMonthly || a.rank - b.rank);
    if (sortMode === "data-desc") copy.sort((a, b) => b.dataGB - a.dataGB || a.rank - b.rank);
    if (sortMode === "unit-asc") copy.sort((a, b) => a.unitCostPerGB - b.unitCostPerGB || a.rank - b.rank);
    return copy;
  }, [maxBudget, minData, sortMode]);

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {/* Interactive Control Deck */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.25rem",
          padding: "1.5rem",
          background: "#191721",
          color: "#F4F1FA",
          border: "3px solid #191721",
          boxShadow: "8px 8px 0 #FF3981",
        }}
      >
        <div>
          <label htmlFor="budget-slider" className="mono-tag" style={{ color: "#F7E651", display: "block", marginBottom: 8 }}>
            月付预算上限：¥{maxBudget}/月（折前）
          </label>
          <input
            id="budget-slider"
            type="range"
            min={minPrice}
            max={maxPrice}
            step={1}
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#FF3981" }}
          />
          <div className="mono-tag" style={{ display: "flex", justifyContent: "space-between", opacity: 0.72, marginTop: 4 }}>
            <span>¥{minPrice}</span>
            <span>¥{Math.round((minPrice + maxPrice) / 2)}</span>
            <span>¥{maxPrice}</span>
          </div>
        </div>

        <div>
          <label htmlFor="data-slider" className="mono-tag" style={{ color: "#C4B5FF", display: "block", marginBottom: 8 }}>
            最低月流量需求：{minData} GB
          </label>
          <input
            id="data-slider"
            type="range"
            min={minDataBound}
            max={maxDataBound}
            step={10}
            value={minData}
            onChange={(e) => setMinData(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#F7E651" }}
          />
          <div className="mono-tag" style={{ display: "flex", justifyContent: "space-between", opacity: 0.72, marginTop: 4 }}>
            <span>{minDataBound}GB</span>
            <span>{Math.round((minDataBound + maxDataBound) / 2)}GB</span>
            <span>{maxDataBound}GB</span>
          </div>
        </div>

        <div>
          <span className="mono-tag" style={{ color: "#F4F1FA", display: "block", marginBottom: 8 }}>
            排序方式（独立于推荐位）
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {(
              [
                ["editorial", "固定推荐顺序"],
                ["unit-asc", "单位成本最低"],
                ["price-asc", "价格升序"],
                ["data-desc", "流量最多"],
              ] as [SortMode, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSortMode(key)}
                style={{
                  padding: "6px 10px",
                  border: "2px solid #F4F1FA",
                  background: sortMode === key ? "#F7E651" : "transparent",
                  color: sortMode === key ? "#191721" : "#F4F1FA",
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Reordered Results */}
      <div style={{ display: "grid", gap: "1rem" }}>
        {filtered.length === 0 ? (
          <div style={{ padding: "2rem", border: "2px dashed #191721", textAlign: "center" }}>
            当前筛选条件（≤¥{maxBudget} 且 ≥{minData}GB）暂无匹配套餐，请适当放宽预算或流量滑块。
          </div>
        ) : (
          filtered.map((brand) => {
            const dataRatio = Math.round((brand.dataGB / 120) * 100);
            return (
              <article
                key={brand.slug}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "1rem",
                  alignItems: "center",
                  padding: "1.25rem 1.4rem",
                  background: brand.rank === 1 ? "#FFFFFF" : "#F4F1FA",
                  border: brand.rank === 1 ? "3px solid #FF3981" : "2px solid #191721",
                  boxShadow: brand.rank === 1 ? "6px 6px 0 #191721" : "4px 4px 0 #191721",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span
                      className="mono-tag"
                      style={{
                        background: "#191721",
                        color: brand.rank === 1 ? "#FF3981" : "#F7E651",
                        padding: "2px 7px",
                      }}
                    >
                      #{brand.rank}
                    </span>
                    <span className="mono-tag" style={{ opacity: 0.72 }}>
                      {brand.tierLabel}
                    </span>
                  </div>
                  <h3 style={{ margin: "4px 0", fontSize: "1.35rem", fontWeight: 900 }}>
                    <Link to={`/brands/${brand.slug}/`}>{brand.name}</Link>
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-muted)" }}>{brand.shortTagline}</p>
                </div>

                <div>
                  <div style={{ display: "flex", gap: "1.2rem", alignItems: "baseline", marginBottom: 8 }}>
                    <span style={{ fontSize: "1.6rem", fontWeight: 900, fontFamily: "var(--font-mono)" }}>
                      ¥{brand.priceMonthly}
                      <small style={{ fontSize: "0.75rem", fontWeight: 600 }}>/月(折前)</small>
                    </span>
                    <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "#191721" }}>{brand.dataGB} GB</span>
                    <span className="mono-tag" style={{ color: "#FF3981" }}>
                      ¥{brand.unitCostPerGB.toFixed(3)}/GB
                    </span>
                  </div>
                  <div style={{ height: 10, background: "rgba(25,23,33,0.12)", width: "100%" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${dataRatio}%`,
                        background: brand.accentColor,
                        transition: "width 320ms cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, justifyContent: "flex-end" }}>
                  <CouponCopyButton code={brand.couponCode} compact />
                  <Link to={`/stories/${brand.slug}/`} className="btn-outline" style={{ padding: "6px 12px", fontSize: "0.82rem" }}>
                    评测
                  </Link>
                  <Magnet strength={0.18}>
                    <a
                      href={brand.affiliateUrl}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="btn-primary"
                      style={{ padding: "7px 14px", fontSize: "0.84rem" }}
                    >
                      直达官网 <ArrowUpRight size={15} />
                    </a>
                  </Magnet>
                </div>
              </article>
            );
          })
        )}
      </div>

      <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--text-muted)" }}>
        注：标称单位流量成本 = 折前月付价格 ÷ 标称月流量，仅作参数对照，不等同于实际网络质量；各品牌优惠码实时抵扣力度请以官网结账页显示为准。
      </p>
    </div>
  );
}
