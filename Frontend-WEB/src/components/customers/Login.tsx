import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Nike‑style join / sign‑in form with two steps:
 * 1. Enter email → Next
 * 2. Enter password + “Forgot password?”
 *
 * Props / API integration hooks can replace console.log sections.
 */
export default function AuthPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleNext = () => {
    if (!email.trim()) return;
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: replace with real auth call
    console.log({ email, password });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="max-w-md w-full mx-auto px-4 py-10">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
          alt="Nike"
          className="w-10 mb-8"
        />

        <h1 className="text-2xl font-semibold mb-2">
          {step === 1 ? "Enter your email to join us or sign in." : "Enter your password"}
        </h1>

        {/* country row (static) */}
        {step === 1 && (
          <p className="text-sm text-gray-700 mb-6 flex items-center gap-1">
            United States <button className="underline font-medium">Change</button>
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-1">
              <label htmlFor="email" className="text-xs font-medium text-gray-600">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
                required
              />
            </div>
          ) : (
            <div className="space-y-1">
              <label htmlFor="password" className="text-xs font-medium text-gray-600">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
                required
              />
              <button type="button" className="text-xs underline mt-1">
                Forgot password?
              </button>
            </div>
          )}

          {/* terms */}
          {step === 1 && (
            <p className="text-xs text-gray-600 leading-relaxed">
              By continuing, I agree to Nike's <a className="underline" href="#">Privacy Policy</a> and{' '}
              <a className="underline" href="#">Terms of Use</a>.
            </p>
          )}

          <button
            type={step === 1 ? "button" : "submit"}
            onClick={step === 1 ? handleNext : undefined}
            className="w-full bg-black text-white rounded-full py-3 font-medium disabled:opacity-50"
            disabled={step === 1 ? !email.trim() : !password.trim()}
          >
            {step === 1 ? "Next" : "Sign In"}
          </button>
        </form>
      </main>

     
    </div>
  );
}
