import { useState } from "react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useLogin } from "../../features/users/hooks/useLogin";
import { useAuth } from "../../contexts/AuthProvider";


function LinktreeLogo() {
  return (
    <div className="flex items-center gap-2 text-black">
      <span className="text-[26px] font-extrabold tracking-tight">My Shop</span>
      <div className="relative h-7 w-7">
        <span className="absolute left-1/2 top-0 h-7 w-[3px] -translate-x-1/2 rounded-full bg-lime-500" />
        <span className="absolute left-0 top-1/2 h-[3px] w-7 -translate-y-1/2 rounded-full bg-lime-500" />
        <span className="absolute left-[4px] top-[4px] h-[3px] w-5 rotate-45 rounded-full bg-lime-500" />
        <span className="absolute left-[4px] top-[4px] h-[3px] w-5 -rotate-45 rounded-full bg-lime-500" />
      </div>
    </div>
  );
}

function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
}: {
  label: string;
  type?: string;
  placeholder: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-zinc-700">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="h-12 w-full rounded-xl border border-zinc-200 bg-[#f2f2ef] px-4 text-sm outline-none transition focus:border-zinc-400 focus:bg-white"
      />
    </div>
  );
}

function SocialCircle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg">
      {children}
    </div>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M8 5.5v13l10-6.5-10-6.5z" />
    </svg>
  );
}

function StarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.8l2.2 6.4h6.8l-5.5 4 2.1 6.6-5.6-4-5.6 4 2.1-6.6-5.5-4h6.8L12 2.8z" />
    </svg>
  );
}

function TwitterXIcon() {
  return <span className="text-[28px] font-bold leading-none">𝕏</span>;
}

function YoutubeIcon() {
  return (
    <div className="relative h-7 w-10 rounded-[10px] bg-white">
      <div className="absolute left-[15px] top-1/2 h-0 w-0 -translate-y-1/2 border-b-[7px] border-l-[11px] border-t-[7px] border-b-transparent border-l-slate-900 border-t-transparent" />
    </div>
  );
}

function TikTokIcon() {
  return <span className="text-[26px] font-bold leading-none">♪</span>;
}

function ActionButton({
  loading,
  label,
  onClick,
}: {
  loading: boolean;
  label: string;
  onClick: () => Promise<void> | void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`h-14 w-full rounded-xl text-lg font-semibold transition ${loading
          ? "cursor-not-allowed bg-[#cfcfc7] text-zinc-500 opacity-80"
          : "bg-[#d9d9d2] text-zinc-700 hover:bg-[#cfcfc7]"
        }`}
    >
      {loading ? "Loading..." : label}
    </button>
  );
}

function RightShowcase() {
  const orders = [
    {
      id: "#1045",
      customer: "Ahmed Ali",
      product: "iPhone 15 Pro",
      amount: "4,850 LYD",
      status: "Paid",
    },
    {
      id: "#1044",
      customer: "Sara Omar",
      product: "AirPods Pro",
      amount: "1,050 LYD",
      status: "Paid",
    },
    {
      id: "#1043",
      customer: "Mohamed Ali",
      product: "Smart Watch",
      amount: "620 LYD",
      status: "Pending",
    },
  ];

  const chartBars = [38, 48, 42, 65, 54, 78, 68, 92, 74, 100, 82, 110];

  return (
    <div className="relative hidden min-h-screen overflow-hidden bg-[#eef2ff] lg:flex lg:w-1/2">
      {/* Background decorations */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-300/40 blur-3xl" />
      <div className="absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-blue-300/40 blur-3xl" />
      <div className="absolute left-[42%] top-[35%] h-64 w-64 rounded-full bg-purple-200/40 blur-3xl" />

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(#c7d2fe 1px, transparent 1px), linear-gradient(90deg, #c7d2fe 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-8 py-10 xl:px-12">
        <div className="relative w-full max-w-[720px]">
          {/* Heading */}
          <div className="mb-7 max-w-[500px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm backdrop-blur">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              Your store is growing
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 xl:text-5xl">
              Manage your business
              <span className="block text-indigo-600">from one place.</span>
            </h2>

            <p className="mt-4 max-w-[460px] text-base leading-7 text-slate-600">
              Track sales, manage orders and grow your online store with a
              simple and powerful dashboard.
            </p>
          </div>

          {/* Main dashboard */}
          <div className="relative rounded-[28px] border border-white/80 bg-white/90 p-4 shadow-[0_35px_100px_-30px_rgba(30,41,59,0.35)] backdrop-blur-xl">
            {/* Browser top */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 px-2 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>

              <div className="rounded-full bg-slate-100 px-8 py-2 text-[11px] font-medium text-slate-500">
                dashboard.myshop.ly
              </div>

              <div className="h-8 w-8 rounded-full bg-indigo-100" />
            </div>

            <div className="flex gap-4">
              {/* Sidebar */}
              <aside className="hidden w-[145px] shrink-0 rounded-2xl bg-slate-950 p-4 xl:block">
                <div className="mb-7 flex items-center gap-2 text-white">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M3 9l9-6 9 6v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 21V12h6v9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <span className="text-sm font-bold">My Shop</span>
                </div>

                <div className="space-y-2">
                  {[
                    { name: "Overview", active: true },
                    { name: "Products", active: false },
                    { name: "Orders", active: false },
                    { name: "Customers", active: false },
                    { name: "Analytics", active: false },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className={`rounded-lg px-3 py-2.5 text-xs font-medium ${
                        item.active
                          ? "bg-indigo-500 text-white"
                          : "text-slate-400"
                      }`}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>

                <div className="mt-12 rounded-xl bg-white/10 p-3">
                  <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/20 text-emerald-400">
                    ↑
                  </div>
                  <p className="text-[10px] leading-4 text-slate-300">
                    Sales increased by
                  </p>
                  <p className="text-sm font-bold text-white">+24.5%</p>
                </div>
              </aside>

              {/* Dashboard content */}
              <main className="min-w-0 flex-1">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Welcome back</p>
                    <h3 className="text-lg font-bold text-slate-900">
                      Store Overview
                    </h3>
                  </div>

                  <button
                    type="button"
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-[11px] font-semibold text-white shadow-lg shadow-indigo-200"
                  >
                    + Add product
                  </button>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d="M3 3v18h18"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 15l4-4 3 3 5-7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <p className="text-[10px] text-slate-400">Total sales</p>
                    <p className="mt-1 text-sm font-bold text-slate-900 xl:text-base">
                      24,350 LYD
                    </p>
                    <p className="mt-1 text-[9px] font-semibold text-emerald-500">
                      +18.2% this month
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d="M6 2l1 4h10l1-4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M4 6h16l-1 15H5L4 6z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <p className="text-[10px] text-slate-400">Orders</p>
                    <p className="mt-1 text-sm font-bold text-slate-900 xl:text-base">
                      145
                    </p>
                    <p className="mt-1 text-[9px] font-semibold text-emerald-500">
                      +12 new orders
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"
                          strokeLinecap="round"
                        />
                        <circle cx="9" cy="7" r="4" />
                        <path
                          d="M22 21v-2a4 4 0 00-3-3.87"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <p className="text-[10px] text-slate-400">Customers</p>
                    <p className="mt-1 text-sm font-bold text-slate-900 xl:text-base">
                      1,248
                    </p>
                    <p className="mt-1 text-[9px] font-semibold text-emerald-500">
                      +58 this week
                    </p>
                  </div>
                </div>

                {/* Chart and orders */}
                <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-[1fr_1.15fr]">
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-900">
                          Sales analytics
                        </p>
                        <p className="mt-1 text-[9px] text-slate-400">
                          Last 12 days
                        </p>
                      </div>

                      <span className="rounded-md bg-slate-50 px-2 py-1 text-[9px] text-slate-500">
                        July
                      </span>
                    </div>

                    <div className="mt-5 flex h-[105px] items-end gap-2">
                      {chartBars.map((height, index) => (
                        <div
                          key={index}
                          className="group flex h-full flex-1 items-end"
                        >
                          <div
                            style={{ height: `${height / 1.3}px` }}
                            className={`w-full rounded-t-md transition ${
                              index === 9
                                ? "bg-indigo-600"
                                : "bg-indigo-100 group-hover:bg-indigo-300"
                            }`}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex justify-between text-[8px] text-slate-300">
                      <span>01</span>
                      <span>04</span>
                      <span>08</span>
                      <span>12</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-900">
                          Recent orders
                        </p>
                        <p className="mt-1 text-[9px] text-slate-400">
                          Latest customer purchases
                        </p>
                      </div>

                      <button
                        type="button"
                        className="text-[9px] font-semibold text-indigo-600"
                      >
                        View all
                      </button>
                    </div>

                    <div className="space-y-2">
                      {orders.map((order, index) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
                                index === 0
                                  ? "bg-indigo-100 text-indigo-600"
                                  : index === 1
                                    ? "bg-orange-100 text-orange-600"
                                    : "bg-emerald-100 text-emerald-600"
                              }`}
                            >
                              {order.customer.charAt(0)}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-[10px] font-semibold text-slate-800">
                                {order.customer}
                              </p>
                              <p className="truncate text-[8px] text-slate-400">
                                {order.product}
                              </p>
                            </div>
                          </div>

                          <div className="ml-2 text-right">
                            <p className="whitespace-nowrap text-[9px] font-bold text-slate-700">
                              {order.amount}
                            </p>
                            <p
                              className={`mt-0.5 text-[8px] font-semibold ${
                                order.status === "Paid"
                                  ? "text-emerald-500"
                                  : "text-orange-500"
                              }`}
                            >
                              {order.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </div>

          {/* Phone store preview */}
          <div className="absolute -bottom-12 -right-7 hidden w-[170px] rotate-[3deg] rounded-[28px] border-[6px] border-slate-900 bg-white p-2 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.55)] xl:block">
            <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-slate-900" />

            <div className="overflow-hidden rounded-[18px] bg-slate-50">
              <div className="flex items-center justify-between bg-white px-3 py-3">
                <span className="text-[9px] font-extrabold text-slate-900">
                  My Shop
                </span>

                <div className="relative">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-slate-800"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M6 6h15l-1.5 9h-12z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 6L5 3H2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="9" cy="20" r="1" />
                    <circle cx="18" cy="20" r="1" />
                  </svg>

                  <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-indigo-600" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-violet-600 px-3 py-4 text-white">
                <p className="text-[8px] text-white/70">New collection</p>
                <p className="mt-1 text-[13px] font-bold leading-4">
                  Shop smarter.
                  <br />
                  Live better.
                </p>
                <button
                  type="button"
                  className="mt-3 rounded-md bg-white px-3 py-1.5 text-[7px] font-bold text-indigo-600"
                >
                  Shop now
                </button>
              </div>

              <div className="p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[9px] font-bold text-slate-900">
                    Popular products
                  </p>
                  <p className="text-[7px] text-indigo-600">View all</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-white p-2 shadow-sm">
                    <div className="flex h-14 items-center justify-center rounded-md bg-indigo-50">
                      <div className="h-10 w-6 rounded-md bg-gradient-to-b from-slate-700 to-slate-950 shadow" />
                    </div>
                    <p className="mt-2 truncate text-[7px] font-semibold text-slate-800">
                      iPhone 15 Pro
                    </p>
                    <p className="mt-1 text-[7px] font-bold text-indigo-600">
                      4,850 LYD
                    </p>
                  </div>

                  <div className="rounded-lg bg-white p-2 shadow-sm">
                    <div className="flex h-14 items-center justify-center rounded-md bg-orange-50">
                      <div className="relative h-8 w-8 rounded-full border-[5px] border-slate-800">
                        <div className="absolute -left-2 top-1 h-5 w-2 rounded bg-slate-800" />
                        <div className="absolute -right-2 top-1 h-5 w-2 rounded bg-slate-800" />
                      </div>
                    </div>
                    <p className="mt-2 truncate text-[7px] font-semibold text-slate-800">
                      Headphones
                    </p>
                    <p className="mt-1 text-[7px] font-bold text-indigo-600">
                      550 LYD
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* New order notification */}
          <div className="absolute -left-5 bottom-24 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M20 6L9 17l-5-5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <p className="text-[10px] text-slate-400">New order received</p>
              <p className="text-xs font-bold text-slate-900">
                Order #1046 · 890 LYD
              </p>
            </div>
          </div>

          {/* Payment methods */}
          <div className="absolute -bottom-5 left-14 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:flex">
            <div>
              <p className="text-[9px] text-slate-400">Secure payments</p>
              <p className="text-[11px] font-bold text-slate-800">
                Multiple payment methods
              </p>
            </div>

            <div className="flex items-center -space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-[8px] font-bold text-white">
                VISA
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-bold text-white">
                $
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[10px] font-bold text-white">
                LY
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
type loginComponentProps = {
  setMode: React.Dispatch<
    React.SetStateAction<"login" | "signup">
  >;
};

export function LoginComponent({
  setMode
}: loginComponentProps) {
  //const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate, isPending, error } = useLogin();
  const { login , adminlogin } = useAuth()
  const navigate = useNavigate();

  const handleLogin = async () => {
    mutate(
      {
        email: email,
        password: password,
      },
      {
        onSuccess: (data:any) => {
          if(data.access == "trader"){
          login(data.msg)
          navigate("/user");
          }
          else{
          // admin login 
          adminlogin(data.msg)
          navigate("/admin");
          }

        },
        onError: (error: any) => {
          console.log(error?.response?.data)
          toast.error(
            error?.response?.data.msg || "Something went wrong"
          );
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f5f3] lg:flex">
      <div className="flex min-h-screen w-full flex-col px-6 py-10 sm:px-10 lg:w-1/2 lg:px-14 xl:px-20">
        <div className="mb-10">
          <LinktreeLogo />
        </div>

        <div className="mx-auto flex w-full max-w-[470px] flex-1 flex-col justify-center pb-16">
          <div className="mb-10 text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-black">Login</h1>
            <p className="mt-4 text-2xl text-zinc-600">Welcome back</p>
          </div>

          <div className="space-y-5">
            <InputField
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <ActionButton loading={isPending} onClick={handleLogin} label="Continue" />
          </div>

          <p className="mt-10 text-center text-base leading-7 text-zinc-600">
            By clicking <span className="font-semibold text-zinc-700">Login</span>, you agree to the
            terms and privacy policy.
          </p>

           <p className="mt-10 text-center text-lg text-zinc-700">
            

            <button
              type="button"
              onClick={() => navigate("/forget") }
              className="font-semibold text-indigo-600 cursor-pointer"
            >
              Forgot your Password?
            </button>
          </p>

          <p className="mt-10 text-center text-lg text-zinc-700">
            Don&apos;t have an account?{" "}

            <button
              type="button"
              onClick={() => setMode("signup")}
              className="font-semibold text-indigo-600 cursor-pointer"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>

      <RightShowcase />
    </div>
  );
}



