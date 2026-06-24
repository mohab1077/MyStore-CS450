import React, { useState, useEffect, useRef } from "react";
import {
  Search as SearchIcon,
  Heart,
  ShoppingBag,
  ChevronDown,
  X as CloseIcon,
  CheckCircle,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Config – categories & suggestion data
// ---------------------------------------------------------------------------
const categories = [
  "New & Featured",
  "Men",
  "Women",
  "Kids",
  "Sale",
  "Back to School",
];

const suggestionPool = [
  "Air Max 90",
  "Air Force 1",
  "Jordan Retro 4",
  "Dri‑FIT Tee",
  "Pegasus 40",
  "Metcon 9",
  "Club Fleece Hoodie",
  "ZoomX Vaporfly",
  "React Infinity Run",
  "Court Vision Low",
];

// Dummy latest‑added item (replace with real cart state)
const lastAdded = {
  image:
    "https://static.nike.com/a/images/t_PDP_864_v1/f_auto,q_auto:eco/e660f24a-f7e8-429b-8913-bb589c6a0dff/air-force-1-07-shoes-5UV3d4.png",
  name: "Nike Air Force 1 '07",
  subtitle: "Men's Shoes",
  size: "M 9 / W 10.5",
  price: "$110",
};

// ---------------------------------------------------------------------------
// CartPopover – appears when bag icon clicked
// ---------------------------------------------------------------------------
function CartPopover({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute top-14 right-4 w-80 bg-white border rounded-lg shadow-xl z-40 animate-fade-in">
      <div className="p-4 flex items-start gap-2">
        <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
        <p className="font-medium">Added to Bag</p>
        <button onClick={onClose} className="ml-auto text-gray-500 hover:text-black">
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>
      <div className="flex gap-4 px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lastAdded.image}
          alt={lastAdded.name}
          className="w-20 h-20 object-contain rounded bg-gray-100"
        />
        <div className="flex-1 text-sm">
          <p className="font-medium leading-snug">{lastAdded.name}</p>
          <p className="text-gray-600">{lastAdded.subtitle}</p>
          <p className="text-gray-600">Size {lastAdded.size}</p>
          <p className="mt-1 font-medium">{lastAdded.price}</p>
        </div>
      </div>
      <div className="flex gap-4 px-4 pb-4 mt-6">
        <button className="flex-1 border rounded-full py-3 text-sm font-medium hover:bg-gray-50">
          View Bag (1)
        </button>
        <button className="flex-1 bg-black text-white rounded-full py-3 text-sm font-medium hover:opacity-90">
          Checkout
        </button>
      </div>
      
    </div>
  );
}

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------
export default function Navbar() {
  // Mobile “More” dropdown
  const [moreOpen, setMoreOpen] = useState(false);
  const visibleMobile = 3;

  // Search state
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSug, setShowSug] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Cart popover state
  const [showCart, setShowCart] = useState(false);

  // Update suggestions as user types
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const q = query.toLowerCase();
    const matched = suggestionPool.filter((s) => s.toLowerCase().includes(q)).slice(0, 5);
    setSuggestions(matched);
  }, [query]);

  // Click‑outside to close suggestions & cart
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target as Node)
      ) {
        setShowSug(false);
      }
      // close cart if clicked outside popover or bag icon area
      const pop = document.getElementById("cart-popover");
      const bag = document.getElementById("bag-btn");
      if (showCart && pop && bag && !pop.contains(e.target as Node) && !bag.contains(e.target as Node)) {
        setShowCart(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showCart]);

  const mobileCats = categories.slice(0, visibleMobile);
  const hiddenCats = categories.slice(visibleMobile);

  return (
    <header className="w-full border-b bg-white relative">
      {/* Utility bar */}
      <div className="flex items-center justify-between px-4 py-1 text-xs sm:text-sm">
        <nav className="flex items-center gap-3 text-gray-600 overflow-x-auto whitespace-nowrap flex-1 justify-end sm:justify-center md:justify-end px-1">
          <a href="#" className="hover:text-black flex-shrink-0">
            Help
          </a>
          <span className="w-px h-4 bg-gray-300" />
          <a href="#" className="hover:text-black flex-shrink-0">
            Join Us
          </a>
          <span className="w-px h-4 bg-gray-300" />
          <a href="#" className="hover:text-black flex-shrink-0">
            Sign In
          </a>
        </nav>
      </div>

      {/* Main nav */}
      <div className="flex items-center justify-between px-4 py-3 relative">
        {/* Logo */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
          alt="Nike"
          className="w-16 object-contain flex-shrink-0"
        />

        {/* Categories – mobile */}
        <ul className="flex items-center gap-4 font-medium lg:hidden flex-1 justify-center">
          {mobileCats.map((cat) => (
            <li key={cat} className="flex-shrink-0">
              <a href="#" className="hover:text-gray-700">
                {cat}
              </a>
            </li>
          ))}
          {hiddenCats.length > 0 && (
            <li className="relative flex-shrink-0">
              <button
                onClick={() => setMoreOpen((o) => !o)}
                className="flex items-center gap-1 hover:text-gray-700"
              >
                More <ChevronDown className="w-4 h-4" />
              </button>
              {moreOpen && (
                <ul className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-20 text-sm">
                  {hiddenCats.map((cat) => (
                    <li key={cat}>
                      <a
                        href="#"
                        className="block px-3 py-2 hover:bg-gray-100"
                        onClick={() => setMoreOpen(false)}
                      >
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )}
        </ul>

        {/* Categories – desktop */}
        <ul className="hidden lg:flex items-center gap-6 font-medium flex-1 justify-center">
          {categories.map((cat) => (
            <li key={cat} className="flex-shrink-0">
              <a href="#" className="hover:text-gray-700">
                {cat}
              </a>
            </li>
          ))}
        </ul>

        {/* Search & actions */}
        <div className="flex items-center gap-4 flex-shrink-0" ref={searchRef}>
          {/* Search input */}
          <div
            className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 relative"
            onFocus={() => setShowSug(true)}
          >
            <SearchIcon className="w-4 h-4 text-gray-600" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="bg-transparent placeholder-gray-500 outline-none text-sm pl-2 w-28 md:w-40"
            />
            {showSug && suggestions.length > 0 && (
              <ul className="absolute left-0 top-full mt-1 w-full bg-white border rounded shadow z-30 text-sm max-h-60 overflow-y-auto">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setQuery(s);
                        setShowSug(false);
                      }}
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Heart className="w-5 h-5" />
          <button id="bag-btn" onClick={() => setShowCart((v) => !v)} className="relative">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>

        {/* Cart popover */}
        {showCart && (
          <div id="cart-popover">
            <CartPopover onClose={() => setShowCart(false)} />
          </div>
        )}
      </div>
    </header>
  );
}
