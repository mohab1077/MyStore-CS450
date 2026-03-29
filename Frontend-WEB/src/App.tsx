
import { useState } from 'react';
import './App.css'
import { SignupComponent } from './components/common/SignUp';
import { LoginComponent } from './components/common/Login';

function App() {

 const [mode, setMode] = useState<"login" | "signup">("signup");

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 rounded-full border border-zinc-200 bg-white/90 p-1 shadow-lg backdrop-blur">
        <button
          onClick={() => setMode("signup")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            mode === "signup" ? "bg-black text-white" : "text-zinc-700"
          }`}
        >
          Sign up
        </button>
        <button
          onClick={() => setMode("login")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            mode === "login" ? "bg-black text-white" : "text-zinc-700"
          }`}
        >
          Login
        </button>
      </div>

      {mode === "signup" ? <SignupComponent /> : <LoginComponent />}
    </div>
  );
}

export default App
