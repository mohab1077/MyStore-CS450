import React, { useState } from "react";
import { Trash2 as TrashIcon, Plus } from "lucide-react";
import Navbar from "./Navbar";

// ---------------------------------------------------------------------------
// Types (updated per user spec)
// ---------------------------------------------------------------------------
interface IAddress {
  id: string; // internal key for React list
  name: string; // e.g. "Home"
  googleMapLink: string; // full https:// maps link
}

interface CustomerForm {
  name: string;
  email: string;
  phone: string;
  addresses: IAddress[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const genId = () => Math.random().toString(36).slice(2);

function Field({ label, id, type = "text", value, onChange }: { label: string; id: string; type?: string; value: string; onChange: (v: string) => void }) {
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

// ---------------------------------------------------------------------------
export default function EditCustomerPage({
  initial = {
    name: "John Doe",
    email: "john@example.com",
    phone: "+15551234567",
    addresses: [
      { id: genId(), name: "Home", googleMapLink: "https://maps.google.com/?q=40.741895,-73.989308" },
    ],
  },
}: {
  initial?: CustomerForm;
}) {
  const [form, setForm] = useState<CustomerForm>(initial);

  const updateField = (k: keyof CustomerForm, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const updateAddr = (id: string, k: keyof IAddress, v: string) =>
    setForm((f) => ({
      ...f,
      addresses: f.addresses.map((a) => (a.id === id ? { ...a, [k]: v } : a)),
    }));

  const addAddr = () =>
    setForm((f) => ({
      ...f,
      addresses: [...f.addresses, { id: genId(), name: "", googleMapLink: "" }],
    }));

  const removeAddr = (id: string) => setForm((f) => ({ ...f, addresses: f.addresses.filter((a) => a.id !== id) }));

  const emailOk = /.+@.+\..+/.test(form.email);
  const phoneOk = /^\+?\d{7,15}$/.test(form.phone);
  const addrOk = form.addresses.every((a) => a.name.trim() && a.googleMapLink.trim());
  const canSave = form.name.trim() && emailOk && phoneOk && addrOk;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("submit", form);
  };

  return (
    <div>
        <Navbar/>
    <div className="min-h-screen flex flex-col justify-between">
      <main className="max-w-md w-full mx-auto px-4 py-10 space-y-8">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike" className="w-10" />
        <h1 className="text-2xl font-semibold">Edit Your Information</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Field label="Name" id="name" value={form.name} onChange={(v) => updateField("name", v)} />
          <Field label="Email" id="email" type="email" value={form.email} onChange={(v) => updateField("email", v)} />
          <Field label="Phone" id="phone" type="tel" value={form.phone} onChange={(v) => updateField("phone", v)} />

          {/* Addresses */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">Addresses</span>
              <button type="button" onClick={addAddr} className="flex items-center gap-1 text-sm">
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            {form.addresses.map((a) => (
              <div key={a.id} className="border rounded p-3 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Name (e.g., Home)"
                    value={a.name}
                    onChange={(e) => updateAddr(a.id, "name", e.target.value)}
                    className="flex-1 border rounded px-2 py-1"
                  />
                  <button type="button" onClick={() => removeAddr(a.id)} className="text-gray-500 hover:text-black">
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
                <input
                  placeholder="Google Maps link"
                  value={a.googleMapLink}
                  onChange={(e) => updateAddr(a.id, "googleMapLink", e.target.value)}
                  className="w-full border rounded px-2 py-1"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-3 font-medium disabled:opacity-50"
            disabled={!canSave}
          >
            Save Changes
          </button>
        </form>
      </main>

      </div>
    </div>
  );
}
