import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, Search, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "~/data/site";

/**
 * Adapted from React Bits BubbleMenu (@react-bits/BubbleMenu-TS-CSS)
 * Floating AFTERIMAGE navigation island with full-screen bubble menu overlay.
 */
export function BubbleMenu() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.location.href = "/search/";
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: "var(--z-nav)",
          width: "min(1260px, calc(100vw - 24px))",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          background: "rgba(25, 23, 33, 0.94)",
          color: "#F4F1FA",
          border: "2px solid #191721",
          boxShadow: "6px 6px 0 #FF3981",
          backdropFilter: "blur(10px)",
        }}
      >
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            fontWeight: 900,
            letterSpacing: "0.04em",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              background: "#FF3981",
              color: "#191721",
              fontFamily: "var(--font-mono)",
              fontWeight: 900,
              fontSize: "0.95rem",
            }}
          >
            ✳
          </span>
          <span style={{ fontSize: "1.12rem" }}>{SITE.name}</span>
          <span className="mono-tag" style={{ color: "#F7E651", fontSize: "0.72rem" }}>
            JCL.
          </span>
        </Link>

        <nav aria-label="主导航" style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.2rem",
            }}
            className="desktop-nav-links"
          >
            {NAV_ITEMS.slice(1, 7).map((item) => {
              const active = location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    padding: "6px 11px",
                    fontSize: "0.86rem",
                    fontWeight: 700,
                    background: active ? "#F7E651" : "transparent",
                    color: active ? "#191721" : "#F4F1FA",
                    transition: "background 180ms, color 180ms",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            to="/search/"
            aria-label="全站搜索"
            title="全站搜索 (Ctrl+K)"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 11px",
              background: "#C4B5FF",
              color: "#191721",
              fontWeight: 800,
              fontSize: "0.82rem",
              marginLeft: 6,
            }}
          >
            <Search size={15} />
            <span>搜索</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "关闭探索菜单" : "打开探索菜单"}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              background: open ? "#F7E651" : "#FF3981",
              color: "#191721",
              border: "none",
              fontWeight: 900,
              fontSize: "0.82rem",
              cursor: "pointer",
              marginLeft: 4,
            }}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
            <span>{open ? "关闭" : "菜单"}</span>
          </button>
        </nav>
      </header>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="全站探索菜单"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: "var(--z-modal)",
            background: "#191721",
            color: "#F4F1FA",
            padding: "96px 24px 36px",
            overflowY: "auto",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <span className="mono-tag" style={{ color: "#F7E651" }}>
                AFTERIMAGE NAVIGATION / 全站探索索引
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-primary"
                style={{ padding: "8px 16px" }}
              >
                ESC 关闭菜单
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              {NAV_ITEMS.map((item, idx) => {
                const colors = ["#FF3981", "#F7E651", "#C4B5FF", "#F4F1FA"];
                const bg = colors[idx % colors.length];
                const fg = "#191721";
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="cut-corner-sm"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      minHeight: 118,
                      padding: "20px",
                      background: bg,
                      color: fg,
                      fontWeight: 900,
                    }}
                  >
                    <span className="mono-tag" style={{ opacity: 0.72 }}>
                      0{idx + 1} / {item.en}
                    </span>
                    <span style={{ fontSize: "1.55rem" }}>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav-links {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
