import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Hotel,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Loader2,
} from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();

  const API_BASE = useMemo(() => {
    return import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
  }, []);

  const [showPass, setShowPass] = useState(false);
  const [showCpass, setShowCpass] = useState(false);

  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const setStatusMsg = (s, msg) => {
    setStatus(s);
    setMessage(msg);
  };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.fullName.trim())
      return setStatusMsg("error", "Full name required.");

    if (!form.email.trim())
      return setStatusMsg("error", "Email required.");

    if (!form.password)
      return setStatusMsg("error", "Password required.");

    if (form.password.length < 6)
      return setStatusMsg(
        "error",
        "Password must be at least 6 characters."
      );

    if (form.password !== form.confirmPassword)
      return setStatusMsg("error", "Passwords do not match.");

    if (!form.agree)
      return setStatusMsg(
        "error",
        "Please accept Terms & Privacy Policy."
      );

    try {
      setStatus("loading");

      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok)
        return setStatusMsg(
          "error",
          data?.message || "Signup failed."
        );

      if (data?.token)
        localStorage.setItem("token", data.token);

      if (data?.user)
        localStorage.setItem("user", JSON.stringify(data.user));

      setStatusMsg(
        "success",
        data?.message || "Account created successfully."
      );

      const role = data?.user?.role;
      const nextRoute = role === "admin" ? "/admin" : "/user";

      setTimeout(() => navigate(nextRoute), 900);
    } catch {
      setStatusMsg("error", "Server error. Please try again.");
    }
  };

  return (
    <main className="relative bg-bg min-h-screen overflow-hidden">

      {/* Glow */}
      <div className="pointer-events-none absolute top-[-100px] left-1/2 -translate-x-1/2 w-[220px] sm:w-[260px] h-[220px] sm:h-[260px] bg-primary/10 blur-[120px] rounded-full" />

      <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6">

        <div className="mx-auto max-w-7xl">

          {/* GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

            {/* LEFT PANEL */}
            <div className="lg:col-span-5">

              <div className="rounded-3xl border border-border bg-bg/60 backdrop-blur-xl p-5 sm:p-6 md:p-8 shadow-xl">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 border border-border bg-bg/40 px-4 py-2 rounded-full">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-text/70">
                    Join AVYANTA
                  </span>
                </div>

                {/* Heading */}
                <h1 className="mt-5 font-heading text-2xl sm:text-3xl md:text-4xl text-text leading-tight">
                  Create your{" "}
                  <span className="text-primary italic">
                    account
                  </span>
                </h1>

                <p className="mt-4 text-text/70 text-sm sm:text-base leading-relaxed max-w-md">
                  Sign up to save favorites, manage bookings,
                  and access premium guest experience.
                </p>

                {/* Benefits */}
                <div className="mt-6 space-y-3">
                  <Benefit text="Member-only offers & benefits" />
                  <Benefit text="Fast & secure access" />
                  <Benefit text="Priority guest support" />
                </div>

                {/* Brand card */}
                <div className="mt-6 rounded-2xl border border-border bg-bg/40 p-4 sm:p-5">
                  <div className="flex items-center gap-3">

                    <div className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 border border-primary/20">
                      <Hotel className="h-5 w-5 text-primary" />
                    </div>

                    <div>
                      <p className="font-semibold text-text text-sm sm:text-base">
                        AVYANTA
                      </p>
                      <p className="text-text/60 text-xs sm:text-sm">
                        Quiet luxury, thoughtfully delivered.
                      </p>
                    </div>

                  </div>
                </div>

                <div className="mt-4 text-[11px] text-text/40 break-all">
                  API: {API_BASE}
                </div>

              </div>

            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-7">

              <div className="rounded-3xl border border-border bg-bg/60 backdrop-blur-xl p-5 sm:p-6 md:p-8 shadow-xl">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between gap-4">

                  <div>
                    <p className="text-[11px] uppercase font-bold tracking-wider text-text/60">
                      Sign Up
                    </p>

                    <h2 className="mt-1 text-xl sm:text-2xl md:text-3xl font-heading text-text">
                      Become a{" "}
                      <span className="text-primary italic">
                        member
                      </span>
                    </h2>
                  </div>

                  {status === "success" && (
                    <div className="flex items-center gap-2 border border-primary/30 bg-primary/10 px-3 py-1 rounded-full text-primary text-xs">
                      <CheckCircle2 size={16} />
                      Created
                    </div>
                  )}

                </div>

                {/* Message */}
                {message && (
                  <div className={`mt-5 flex gap-2 p-3 rounded-xl text-sm border ${
                    status === "success"
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-red-500/10 border-red-400 text-red-300"
                  }`}>
                    {status === "success"
                      ? <CheckCircle2 size={16}/>
                      : <AlertTriangle size={16}/>}
                    {message}
                  </div>
                )}

                {/* FORM */}
                <form onSubmit={onSubmit} className="mt-6 space-y-4">

                  {/* Name Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      name="fullName"
                      value={form.fullName}
                      onChange={onChange}
                      label="Full Name"
                      icon={User}
                    />

                    <Input
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      label="Email"
                      type="email"
                      icon={Mail}
                    />
                  </div>

                  {/* Passwords */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Password
                      name="password"
                      value={form.password}
                      onChange={onChange}
                      label="Password"
                      show={showPass}
                      onToggle={() => setShowPass(!showPass)}
                    />

                    <Password
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={onChange}
                      label="Confirm Password"
                      show={showCpass}
                      onToggle={() => setShowCpass(!showCpass)}
                    />
                  </div>

                  {/* Checkbox */}
                  <label className="flex gap-3 text-sm text-text/70 items-start">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={form.agree}
                      onChange={onChange}
                      className="mt-1 accent-primary"
                    />
                    I agree to Terms and Privacy Policy
                  </label>

                  {/* Button */}
                  <button
                    disabled={status === "loading"}
                    className="w-full h-12 rounded-full border border-primary text-sm uppercase tracking-wider hover:bg-primary hover:text-white transition"
                  >
                    {status === "loading"
                      ? "Creating..."
                      : "Create Account"}
                  </button>

                  <p className="text-center text-sm text-text/70">
                    Already have account?{" "}
                    <Link
                      to="/login"
                      className="text-primary hover:underline"
                    >
                      Login
                    </Link>
                  </p>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

/* BENEFIT */
function Benefit({ text }) {
  return (
    <div className="flex gap-3 border border-border bg-bg/40 p-3 rounded-xl">
      <div className="w-2 h-2 bg-primary rounded-full mt-2"/>
      <p className="text-sm text-text/70">{text}</p>
    </div>
  );
}

/* INPUT */
function Input({ label, icon: Icon, ...props }) {
  return (
    <div>
      <label className="text-xs uppercase text-text/60 font-bold">
        {label}
      </label>

      <div className="flex items-center gap-2 border border-border rounded-xl px-3 h-11 mt-1">
        {Icon && <Icon size={16} className="text-primary"/>}
        <input
          {...props}
          required
          className="w-full bg-transparent outline-none text-sm"
        />
      </div>
    </div>
  );
}

/* PASSWORD */
function Password({ label, show, onToggle, icon, ...props }) {
  return (
    <div>
      <label className="text-xs uppercase text-text/60 font-bold">
        {label}
      </label>

      <div className="flex items-center gap-2 border border-border rounded-xl px-3 h-11 mt-1">

        <Lock size={16} className="text-primary"/>

        <input
          {...props}
          required
          type={show ? "text" : "password"}
          className="w-full bg-transparent outline-none text-sm"
        />

        <button type="button" onClick={onToggle}>
          {show
            ? <EyeOff size={16}/>
            : <Eye size={16}/>}
        </button>

      </div>
    </div>
  );
}
