import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FieldProps {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}

function Field({ label, id, type = "text", value, onChange }: FieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-xs font-medium text-gray-600">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
        required
      />
    </div>
  );
}

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const minLen = password.length >= 8;
  const complexity = /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password);
  const emailValid = /.+@.+\..+/.test(email);
  const phoneValid = /^\+?\d{7,15}$/.test(phone);

  const canSubmit = name.trim() && emailValid && phoneValid && minLen && complexity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: call signup API
    console.log({ name, email, phone, password });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="max-w-md w-full mx-auto px-4 py-10 space-y-8">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike" className="w-10" />
        <h1 className="text-2xl font-semibold">Create your Nike account</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Field label="Name" id="name" value={name} onChange={setName} />
          <Field label="Email" id="email" type="email" value={email} onChange={setEmail} />
          <Field label="Phone" id="phone" type="tel" value={phone} onChange={setPhone} />

          {/* Password field with toggle */}
          <div className="space-y-1">
            <label htmlFor="pwd" className="text-xs font-medium text-gray-600">
              Password
            </label>
            <div className="flex items-center border rounded px-3 py-3">
              <input
                id="pwd"
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 outline-none"
                placeholder="••••••••"
                required
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <ul className="text-xs mt-1 space-y-0.5">
              <li className={minLen ? "text-green-600" : "text-gray-600"}>✓ Minimum of 8 characters</li>
              <li className={complexity ? "text-green-600" : "text-gray-600"}>
                ✓ Uppercase, lowercase letters and one number
              </li>
            </ul>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-3 font-medium disabled:opacity-50"
            disabled={!canSubmit}
          >
            Sign Up
          </button>
        </form>
      </main>

    
    </div>
  );
}
