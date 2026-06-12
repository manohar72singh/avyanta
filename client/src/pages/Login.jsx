import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Hotel,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Loader2,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const API_BASE = useMemo(() => {
    return import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
  }, []);

  const [showPass, setShowPass] = useState(false);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const setStatusMsg = (s, msg) => {
    setStatus(s);
    setMessage(msg);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.email.trim())
      return setStatusMsg("error", "Email required.");
    if (!form.password)
      return setStatusMsg("error", "Password required.");

    try {
      setStatus("loading");

      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        return setStatusMsg(
          "error",
          data?.message || "Login failed."
        );
      }

      const storage = form.remember
        ? localStorage
        : sessionStorage;

      if (data?.token)
        storage.setItem("token", data.token);

      if (data?.user)
        storage.setItem("user", JSON.stringify(data.user));

      setStatusMsg(
        "success",
        data?.message || "Login successful."
      );

      const role = data?.user?.role;
      const nextRoute =
        role === "admin" ? "/admin" : "/user";

      setTimeout(() => navigate(nextRoute), 800);
    } catch (err) {
      console.error(err);
      setStatusMsg(
        "error",
        "Server error. Please try again."
      );
    }
  };

  return (
    <main className="relative bg-bg min-h-screen flex items-center justify-center px-4 sm:px-6">

      {/* Glow effect */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[260px] w-[260px] rounded-full bg-primary/10 blur-[120px]" />

      <section className="w-full max-w-6xl">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">

          {/* LEFT SIDE */}
          <div className="order-2 lg:order-1">

            <div className="rounded-3xl border border-border bg-bg/50 p-5 sm:p-6 md:p-8 backdrop-blur-xl shadow-lg">

              <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-text/70">
                  Welcome Back
                </span>
              </div>

              <h1 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-heading text-text">
                Login to{" "}
                <span className="text-primary italic">
                  AVYANTA
                </span>
              </h1>

              <p className="mt-3 text-text/70 text-sm sm:text-base">
                Access bookings, saved stays and member benefits.
              </p>

              <div className="mt-6 rounded-2xl border border-border p-4">

                <div className="flex items-center gap-3">

                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/20">
                    <Hotel className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <p className="text-text font-semibold">
                      AVYANTA
                    </p>

                    <p className="text-text/60 text-sm">
                      Quiet luxury experience
                    </p>
                  </div>

                </div>

              </div>

              <div className="mt-6 space-y-3">

                <Info text="Secure login system" />
                <Info text="Manage bookings easily" />
                <Info text="Priority support access" />

              </div>

              <p className="mt-5 text-xs text-text/40 break-all">
                API: {API_BASE}
              </p>

            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="order-1 lg:order-2">

            <div className="rounded-3xl border border-border bg-bg/50 p-5 sm:p-6 md:p-8 backdrop-blur-xl shadow-lg">

              <h2 className="text-xl sm:text-2xl font-heading text-text">
                Sign in to{" "}
                <span className="text-primary italic">
                  continue
                </span>
              </h2>

              {/* STATUS MESSAGE */}
              {message && (
                <div
                  className={`mt-4 rounded-xl p-3 text-sm flex gap-2 ${
                    status === "success"
                      ? "bg-primary/10 text-primary"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="h-4 w-4 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 mt-0.5" />
                  )}
                  {message}
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-5 space-y-4">

                <Input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  label="Email"
                  placeholder="Enter email"
                  type="email"
                  icon={Mail}
                />

                <Password
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  label="Password"
                  placeholder="Enter password"
                  show={showPass}
                  onToggle={() => setShowPass(!showPass)}
                />

                {/* REMEMBER */}
                <div className="flex flex-col sm:flex-row sm:justify-between gap-3 text-sm">

                  <label className="flex items-center gap-2 text-text/70">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={form.remember}
                      onChange={onChange}
                      className="accent-primary"
                    />
                    Remember me
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-primary hover:underline"
                  >
                    Forgot Password?
                  </Link>

                </div>

                {/* BUTTON */}
                <button
                  disabled={status === "loading"}
                  className="w-full py-3 rounded-full border border-primary text-sm font-bold tracking-widest hover:bg-primary hover:text-bg transition flex items-center justify-center gap-2"
                >
                  {status === "loading" && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  Login
                </button>

                <p className="text-center text-sm text-text/70">
                  Don’t have account?{" "}
                  <Link
                    to="/signup"
                    className="text-primary hover:underline"
                  >
                    Signup
                  </Link>
                </p>

              </form>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

/* INFO COMPONENT */
function Info({ text }) {
  return (
    <div className="flex gap-2 text-sm text-text/70">
      <div className="h-2 w-2 bg-primary rounded-full mt-2" />
      {text}
    </div>
  );
}

/* INPUT */
function Input({
  label,
  placeholder,
  type = "text",
  icon: Icon,
  name,
  value,
  onChange,
}) {
  return (
    <div>

      <label className="text-xs text-text/60">
        {label}
      </label>

      <div className="flex items-center border border-border rounded-xl px-3 h-11 mt-1 focus-within:border-primary">

        {Icon && (
          <Icon className="h-4 w-4 text-primary mr-2" />
        )}

        <input
          required
          name={name}
          value={value}
          onChange={onChange}
          type={type}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-text"
        />

      </div>

    </div>
  );
}

/* PASSWORD */
function Password({
  label,
  placeholder,
  show,
  onToggle,
  name,
  value,
  onChange,
}) {
  return (
    <div>

      <label className="text-xs text-text/60">
        {label}
      </label>

      <div className="flex items-center border border-border rounded-xl px-3 h-11 mt-1 focus-within:border-primary">

        <Lock className="h-4 w-4 text-primary mr-2" />

        <input
          required
          name={name}
          value={value}
          onChange={onChange}
          type={show ? "text" : "password"}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-text"
        />

        <button
          type="button"
          onClick={onToggle}
          className="text-text/60"
        >
          {show ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>

      </div>

    </div>
  );
}
