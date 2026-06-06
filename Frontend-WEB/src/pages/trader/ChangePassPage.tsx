import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useChangePassword2 } from "../../features/users/hooks/useChangePassword2";


type FormState = {
  current: string;
  next: string;
  confirm: string;
};

function PasswordField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-zinc-700">{label}</label>

      <input
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-400"
      />
    </div>
  );
}

export default function ChangePasswordPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    current: "",
    next: "",
    confirm: "",
  });

  const { mutate: changePassword, isPending } = useChangePassword2();

  const handleSave = () => {
    if (!form.current.trim()) {
      toast.error("Current password is required");
      return;
    }

    if (!form.next.trim()) {
      toast.error("New password is required");
      return;
    }

    if (!form.confirm.trim()) {
      toast.error("Confirm password is required");
      return;
    }

    if (form.next !== form.confirm) {
      toast.error("New passwords do not match");
      return;
    }

    changePassword(
      {
        oldpassword: form.current,
        password: form.next,
      },
      {
        onSuccess: (data) => {
          toast.success(data || "Password changed successfully");

          setForm({
            current: "",
            next: "",
            confirm: "",
          });
        },

        onError: (error: any) => {
          toast.error(error?.response?.data || "Failed to change password");
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f7fb] to-[#fdf4ff]">
      <div className="mx-auto flex min-h-screen max-w-2xl items-center justify-center p-4">
        <div className="w-full rounded-3xl bg-white p-8 shadow-lg">
          <button
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 transition hover:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 active:scale-95"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>

          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-zinc-900">
              Change Password
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Update your password regularly to keep your account secure.
            </p>
          </div>

          <div className="space-y-5">
            <PasswordField
              label="Current Password"
              value={form.current}
              onChange={(value) =>
                setForm((prev) => ({
                  ...prev,
                  current: value,
                }))
              }
            />

            <PasswordField
              label="New Password"
              value={form.next}
              onChange={(value) =>
                setForm((prev) => ({
                  ...prev,
                  next: value,
                }))
              }
            />

            <PasswordField
              label="Confirm New Password"
              value={form.confirm}
              onChange={(value) =>
                setForm((prev) => ({
                  ...prev,
                  confirm: value,
                }))
              }
            />
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              disabled={isPending}
              onClick={handleSave}
              className={`group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 active:scale-95 ${
                isPending
                  ? "cursor-not-allowed bg-zinc-300 text-zinc-500"
                  : "bg-zinc-900 text-white shadow-md hover:bg-zinc-800 hover:shadow-lg"
              }`}
            >
              {isPending ? (
                <>
                  <svg
                    className="h-5 w-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-75"
                      d="M4 12a8 8 0 018-8v4l3.536-3.536A9.956 9.956 0 0012 2C6.477 2 2 6.477 2 12h2z"
                      fill="currentColor"
                    />
                  </svg>

                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <span>Save Password</span>

                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}