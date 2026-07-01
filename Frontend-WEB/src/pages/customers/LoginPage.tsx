import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";

import { useLoginCustomer } from "../../features/customers/hooks/useLoginCustomer";
import { useAuthCsm } from "../../contexts/CsmProvider";

export default function AuthPage() {
  const { websiteId } = useParams();
  const navigate = useNavigate();

  const { data: website } = useGetWebsite(websiteId || "");
  const storeId = website?._id;

  const { mutate, isPending } = useLoginCustomer();

  const { logincustomer } = useAuthCsm();
  // لو اسمها عندك مختلف بدلها، مثلا: loginCustomer أو login

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleNext = () => {
    if (!email.trim()) return;
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!storeId) {
      toast.error("Shop not found");
      return;
    }

    mutate(
      {
        email,
        password,
        storeId,
      },
      {
        onSuccess: (data: any) => {

          logincustomer(data);

          toast.success("Login successfully");
          navigate(`/${websiteId}`);
        },
        onError: (err: any) => {
          toast.error(err?.response?.data|| "Login failed");
        },
      }
    );
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="max-w-md w-full mx-auto px-4 py-10">
        <Link to={`/${websiteId}`}>
          <img
            src={website?.logo || "/placeholder.png"}
            alt={website?.ShopName || "Shop"}
            className="w-12 h-12 object-contain mb-8"
          />
        </Link>

        <h1 className="text-2xl font-semibold mb-2">
          {step === 1
            ? "Enter your email to sign in."
            : "Enter your password"}
        </h1>

        {step === 1 && (
          <p className="text-sm text-gray-700 mb-6">
            New customer?{" "}
            <Link to={`/${websiteId}/signup`} className="underline font-medium">
              Create account
            </Link>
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
              <label
                htmlFor="password"
                className="text-xs font-medium text-gray-600"
              >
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

              <Link
                to={`/${websiteId}/forget`}
                state={{ email }}
                className="text-xs underline mt-1 inline-block"
              >
                Forgot password?
              </Link>
            </div>
          )}

          {step === 1 && (
            <p className="text-xs text-gray-600 leading-relaxed">
              By continuing, you agree to our{" "}
              <a className="underline" href="#">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a className="underline" href="#">
                Terms of Use
              </a>
              .
            </p>
          )}

          <button
            type={step === 1 ? "button" : "submit"}
            onClick={step === 1 ? handleNext : undefined}
            className="w-full bg-black text-white rounded-full py-3 font-medium disabled:opacity-50"
            disabled={
              step === 1
                ? !email.trim()
                : !password.trim() || !storeId || isPending
            }
          >
            {step === 1 ? "Next" : isPending ? "Signing in..." : "Sign In"}
          </button>

          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full border rounded-full py-3 font-medium"
            >
              Change Email
            </button>
          )}
        </form>
      </main>
    </div>
  );
}