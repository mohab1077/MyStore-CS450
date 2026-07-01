import React, { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";
import { useSendCustomerCode } from "../../features/customers/hooks/useSendCustomerCode";
import { useConfirmCustomerCode } from "../../features/customers/hooks/useConfirmCustomerCode";

export default function ResetPasswordPage() {
  const { websiteId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const { data: website, isLoading: isWebsiteLoading } = useGetWebsite(
    websiteId || ""
  );

  const storeId = website?._id;

  const { mutate: sendCode, isPending: isSending } = useSendCustomerCode();

  const { mutate: confirmCode, isPending: isConfirming } =
    useConfirmCustomerCode();

  const [code, setCode] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);


  const minLen = pwd.length >= 8;
  const complexity =
    /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /\d/.test(pwd);

  const canSave = code.trim().length >= 4 && minLen && complexity;

 useEffect(() => {
  if (!email) {
    navigate(`/${websiteId}/login`, { replace: true });
    return;
  }

  if (!storeId) return;

  const key = `reset-code-sent-${storeId}-${email}`;
  const RESET_CODE_TTL = 60 * 1000;

  const lastSentAt = Number(sessionStorage.getItem(key));
  const now = Date.now();

  if (lastSentAt && now - lastSentAt < RESET_CODE_TTL) return;

  sessionStorage.setItem(key, String(now));

  sendCode(
    { email, storeId },
    {
      onSuccess: () => {
        toast.success("Code sent to your email");
      },
      onError: (err: any) => {
        sessionStorage.removeItem(key);
        toast.error(err?.response?.data || "Failed to send code");
        navigate(`/${websiteId}/login`, { replace: true });
      },
    }
  );
}, [email, storeId, websiteId, navigate, sendCode]);
  const handleSave = () => {
    if (!storeId) {
      toast.error("Shop not found");
      return;
    }

    confirmCode(
      {
        email,
        storeId,
        code,
        password: pwd,
      },
      {
        onSuccess: () => {
          toast.success("Password changed successfully");
          navigate(`/${websiteId}/login`, { replace: true });
        },
        onError: (err: any) => {
          toast.error(err?.response?.data || "Failed to reset password");
        },
      }
    );
  };



  if (isWebsiteLoading ) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-600">
           "Loading..."
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="max-w-md w-full mx-auto px-4 py-10 space-y-8">
        <Link to={`/${websiteId}`}>
          <img
            src={website?.logo || "/placeholder.png"}
            alt={website?.ShopName || "Shop"}
            className="w-12 h-12 object-contain"
          />
        </Link>

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold leading-snug">
            Verify your email and enter a new password.
          </h1>

          <p className="text-sm">
            We've sent a code to{" "}
            <span className="font-medium">{email}</span>{" "}
            <button
              type="button"
              onClick={() => navigate(`/${websiteId}/login`, { replace: true })}
              className="underline font-medium"
            >
              Edit
            </button>
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="code" className="text-xs font-medium text-gray-600">
            Code
          </label>

          <input
            id="code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter code"
            className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
          />


        </div>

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
              {showPwd ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          <ul className="text-xs mt-2 space-y-1">
            <li className={minLen ? "text-green-600" : "text-gray-600"}>
              ✓ Minimum of 8 characters
            </li>

            <li className={complexity ? "text-green-600" : "text-gray-600"}>
              ✓ Uppercase, lowercase letters and one number
            </li>
          </ul>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate(`/${websiteId}/login`, { replace: true })}
            className="underline text-sm"
          >
            Cancel
          </button>

          <button
            type="button"
            className="ml-auto bg-black text-white rounded-full px-6 py-3 disabled:opacity-50"
            disabled={!canSave || isConfirming}
            onClick={handleSave}
          >
            {isConfirming ? "Saving..." : "Save"}
          </button>
        </div>
      </main>
    </div>
  );
}