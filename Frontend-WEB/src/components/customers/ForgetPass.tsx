import React, { useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

/**
 * Verify code + reset password screen inspired by Nike.
 * - Displays email (prop) + Edit link
 * - Code input followed by arrow button to validate
 * - Password input with show/hide toggle & live validation indicators
 */
export default function ResetPasswordPage({ email = "jsmith@example.com" }: { email?: string }) {
  const [code, setCode] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [stepValid, setStepValid] = useState(false);

  const minLen = pwd.length >= 8;
  const complexity = /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /\d/.test(pwd);

  const canSave = code.trim().length >= 4 && minLen && complexity;

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="max-w-md w-full mx-auto px-4 py-10 space-y-8">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike" className="w-10" />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold leading-snug">
            Verify your email and enter a new password.
          </h1>
          <p className="text-sm">
            We've sent a code to <span className="font-medium">{email}</span>{" "}
            <button className="underline font-medium">Edit</button>
          </p>
        </div>

        {/* Code input */}
        <div className="space-y-1">
          <label htmlFor="code" className="text-xs font-medium text-gray-600">
            Code
          </label>
          <div className="flex items-center border rounded px-3 py-3">
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter 6‑digit code"
              className="flex-1 outline-none"
            />
            <button
              type="button"
              disabled={code.trim().length < 4}
              className="disabled:text-gray-400"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Password input */}
        <div className="space-y-1">
          <label htmlFor="pwd" className="text-xs font-medium text-gray-600">
            New Password
          </label>
          <div className="flex items-center border rounded px-3 py-3">
            <input
              id="pwd"
              type={showPwd ? "text" : "password"}
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              className="flex-1 outline-none"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPwd(!showPwd)}>
              {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {/* validation bullets */}
          <ul className="text-xs mt-2 space-y-1">
            <li className={minLen ? "text-green-600" : "text-gray-600"}>✓ Minimum of 8 characters</li>
            <li className={complexity ? "text-green-600" : "text-gray-600"}>
              ✓ Uppercase, lowercase letters and one number
            </li>
          </ul>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button className="underline text-sm">Cancel</button>
          <button
            className="ml-auto bg-black text-white rounded-full px-6 py-3 disabled:opacity-50"
            disabled={!canSave}
            onClick={() => console.log({ code, pwd })}
          >
            Save
          </button>
        </div>
      </main>

      
    </div>
  );
}
