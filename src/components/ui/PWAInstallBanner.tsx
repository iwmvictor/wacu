"use client";
import React, { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PWAInstallBanner() {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setPrompt(e as BeforeInstallPromptEvent);
      if (!localStorage.getItem("wacu_pwa_dismissed")) setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const install = async () => {
    if (!prompt) return;
    await prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === "accepted") setShow(false);
  };

  const dismiss = () => {
    setShow(false);
    localStorage.setItem("wacu_pwa_dismissed", "1");
  };

  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "calc(var(--mobile-nav-h) + 0.75rem + env(safe-area-inset-bottom))",
        left: "0.75rem",
        right: "0.75rem",
        background: "var(--card2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-lg)",
        padding: "0.9rem 1rem",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        zIndex: 800,
        boxShadow: "var(--shadow-lg)",
        animation: "slideInUp 0.4s var(--ease-spring)",
      }}
    >
      <div style={{ width: "2.5rem", height: "2.5rem", background: "var(--primary-light)", borderRadius: "var(--r-md)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Download size={16} style={{ color: "var(--primary)" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--fg)" }}>Install Wacu App</p>
        <p style={{ fontSize: "11px", color: "var(--fg3)" }}>Shop faster, offline-ready</p>
      </div>
      <button onClick={install} className="btn btn-primary btn-sm">Install</button>
      <button onClick={dismiss} style={{ color: "var(--fg3)", background: "none", padding: "0.25rem" }}>
        <X size={16} />
      </button>
    </div>
  );
}
