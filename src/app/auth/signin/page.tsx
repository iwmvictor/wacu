"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignInPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1000));
      toast.success("Signed in successfully!");
      router.push("/account");
    } catch {
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setOauthLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      toast.success("Signed in with Google!");
      router.push("/account");
    } catch {
      toast.error("Google sign-in failed");
    } finally {
      setOauthLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - var(--header-h))",
        display: "flex",
        background: "var(--bg)",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1.5rem",
          width: "100%",
        }}
      >
        <div style={{ width: "100%", maxWidth: "380px", padding: "2rem 0" }}>
          <Link
            href="/"
            style={{ display: "inline-flex", marginBottom: "2rem" }}
          >
            <Image
              src="/images/brand/logo.svg"
              alt="Wacu"
              width={72}
              height={28}
              style={{ height: "1.75rem", width: "auto" }}
            />
          </Link>
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              marginBottom: "0.4rem",
            }}
          >
            Sign in
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "var(--fg3)",
              marginBottom: "1.75rem",
            }}
          >
            Or{" "}
            <Link
              href="/auth/signup"
              style={{ color: "var(--primary)", fontWeight: 500 }}
            >
              create an account
            </Link>
          </p>

          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={oauthLoading}
            className="btn btn-ghost"
            style={{ width: "100%", marginBottom: "1rem", gap: "0.6rem" }}
          >
            {oauthLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            )}
            Continue with Google
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <div
              style={{ flex: 1, height: "1px", background: "var(--border)" }}
            />
            <span style={{ fontSize: "12px", color: "var(--fg3)" }}>
              or email
            </span>
            <div
              style={{ flex: 1, height: "1px", background: "var(--border)" }}
            />
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
          >
            <div>
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--fg2)",
                  display: "block",
                  marginBottom: "0.4rem",
                }}
              >
                Email
              </label>
              <div style={{ position: "relative" }}>
                <Mail
                  size={15}
                  style={{
                    position: "absolute",
                    left: "0.9rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--fg3)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  type="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  required
                  autoComplete="email"
                  className="wacu-input"
                  style={{ paddingLeft: "2.5rem" }}
                />
              </div>
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.4rem",
                }}
              >
                <label
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--fg2)",
                  }}
                >
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  style={{ fontSize: "12px", color: "var(--primary)" }}
                >
                  Forgot?
                </Link>
              </div>
              <div style={{ position: "relative" }}>
                <Lock
                  size={15}
                  style={{
                    position: "absolute",
                    left: "0.9rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--fg3)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  required
                  autoComplete="current-password"
                  className="wacu-input"
                  style={{ paddingLeft: "2.5rem", paddingRight: "2.8rem" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{
                    position: "absolute",
                    right: "0.9rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--fg3)",
                    background: "none",
                  }}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <ArrowRight size={16} />
              )}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "var(--fg3)",
              marginTop: "1.5rem",
            }}
          >
            No account?{" "}
            <Link
              href="/auth/signup"
              style={{ color: "var(--primary)", fontWeight: 500 }}
            >
              Sign up free
            </Link>
          </p>
          <p
            style={{
              textAlign: "center",
              fontSize: "11px",
              color: "var(--fg3)",
              marginTop: "1rem",
              lineHeight: 1.6,
            }}
          >
            By continuing you agree to our{" "}
            <Link href="/privacy" style={{ color: "var(--fg2)" }}>
              Privacy Policy
            </Link>{" "}
            &amp;{" "}
            <Link href="/terms" style={{ color: "var(--fg2)" }}>
              Terms
            </Link>
            .
          </p>
        </div>
      </div>

      {/* Brand visual – desktop */}
      <div
        className="auth-vis"
        style={{
          flex: 1,
          background: "linear-gradient(135deg, #1a3d2b 0%, #0d2218 100%)",
          display: "none",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/images/banner/cta1.avif)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.12,
          }}
        />
        <div
          style={{ position: "relative", textAlign: "center", padding: "2rem" }}
        >
          <Image
            src="/images/brand/logo.svg"
            alt="Wacu"
            width={100}
            height={40}
            style={{ height: "2.5rem", width: "auto", margin: "0 auto 1.5rem" }}
          />
          <h2
            style={{
              fontSize: "1.4rem",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            Your creative workspace
            <br />
            starts here
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.65)",
              maxWidth: "280px",
              lineHeight: 1.8,
              margin: "0 auto",
            }}
          >
            Join thousands of creators and students building better habits with
            Wacu.
          </p>
        </div>
      </div>
      <style>{`@media(min-width:768px){.auth-vis{display:flex!important}}`}</style>
    </div>
  );
}
