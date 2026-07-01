import React, { useState, useEffect, useRef } from "react";
import {
  Search as SearchIcon,
  Heart,
  ShoppingBag,
  ChevronDown,
  X as CloseIcon,
  CheckCircle,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";
import { useGetCart } from "../../features/cart/hooks/useGetCart";
import { useSearchProducts } from "../../features/products/hooks/useSearchProducts";
import { useAuthCsm } from "../../contexts/CsmProvider";

function CartPopover({
  onClose,
  cart,
}: {
  onClose: () => void;
  cart: any;
}) {
  const items = cart?.items || [];

  const total = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="absolute top-14 right-4 w-80 bg-white border rounded-lg shadow-xl z-40">
      <div className="p-4 flex items-start gap-2">
        <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
        <p className="font-medium">Cart</p>

        <button
          onClick={onClose}
          className="ml-auto text-gray-500 hover:text-black"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>

      {items.length === 0 ? (
        <p className="px-4 pb-4 text-sm text-gray-500">Cart is empty</p>
      ) : (
        <>
          <div className="px-4 space-y-3 max-h-64 overflow-y-auto">
            {items.map((item: any) => (
              <div key={item.productId} className="text-sm border-b pb-2">
                <p className="font-medium">{item.name}</p>
                <p className="text-gray-600">Quantity: {item.quantity}</p>
                <p className="font-medium">
                  {(item.price * item.quantity).toFixed(2)} LYD
                </p>
              </div>
            ))}
          </div>

          <div className="px-4 pt-4 flex justify-between font-semibold text-sm">
            <span>Total</span>
            <span>{total.toFixed(2)} LYD</span>
          </div>
        </>
      )}

      <div className="flex gap-4 px-4 pb-4 mt-6">
        <Link
          to="cart"
          onClick={onClose}
          className="flex-1 bg-black text-white rounded-full py-3 text-sm font-medium text-center hover:opacity-90"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { websiteId } = useParams();
  const navigate = useNavigate();

  const { isAuthenticatedCustomer, logoutCustomer } = useAuthCsm();

  const { data: website, isLoading } = useGetWebsite(websiteId || "");
  const storeId = website?._id;

  const { data: cart } = useGetCart(storeId || "");

  const categories = website?.category || [];

  const [moreOpen, setMoreOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showSug, setShowSug] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  const { data: suggestions = [] } = useSearchProducts(
    websiteId || "",
    query.trim()
  );

  const handleSearch = () => {
    const q = query.trim();

    if (!q || !websiteId) return;

    navigate(`/${websiteId}?q=${encodeURIComponent(q)}`);
    setShowSug(false);
    setShowCart(false);
    setMoreOpen(false);
  };

  const handleCategoryClick = () => {
    setMoreOpen(false);
    setShowSug(false);
    setShowCart(false);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSug(false);
      }

      const pop = document.getElementById("cart-popover");
      const bag = document.getElementById("bag-btn");

      if (
        showCart &&
        pop &&
        bag &&
        !pop.contains(e.target as Node) &&
        !bag.contains(e.target as Node)
      ) {
        setShowCart(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showCart]);

  const visibleMobile = 1;
  const mobileCats = categories.slice(0, visibleMobile);
  const hiddenCats = categories.slice(visibleMobile);

  if (isLoading) return null;

  return (
    <header className="w-full border-b bg-white relative">
      <div className="flex items-center justify-between px-4 py-1 text-xs sm:text-sm">
        <nav className="flex items-center gap-3 text-gray-600 overflow-x-auto whitespace-nowrap flex-1 justify-end sm:justify-center md:justify-end px-1">

          <Link to="contact" className="hover:text-black">
            About Us
          </Link>
        <span className="w-px h-4 bg-gray-300" />
          <Link to="tickit" className="hover:text-black">
            Help Center
          </Link>

         <span className="w-px h-4 bg-gray-300" />
          {!isAuthenticatedCustomer ? (
            <>
              <Link to="signup" className="hover:text-black">
                Join Us
              </Link>

              <span className="w-px h-4 bg-gray-300" />

              <Link to="login" className="hover:text-black">
                Sign In
              </Link>
            </>
          ) : (
            <>

              <Link
                to=""
                className="hover:text-black"
                onClick={() => {
                  logoutCustomer()
                }}
              >
                Log Out
              </Link>

              <span className="w-px h-4 bg-gray-300" />
              <Link to="orders" className="hover:text-black">
                My Orders
              </Link>

              <span className="w-px h-4 bg-gray-300" />

              <Link to="info" className="hover:text-black">
                My Info
              </Link>


            </>
          )}
        </nav>
      </div>

      <div className="flex items-center justify-between px-4 py-3 relative">
        <Link
          to={`/${websiteId}`}
          onClick={() => {
            setQuery("");
            setShowSug(false);
            setMoreOpen(false);
          }}
          className="flex items-center gap-3"
        >
          <img
            src={website?.logo || "/placeholder.png"}
            alt={website?.ShopName || "Shop Logo"}
            className="w-16 h-12 object-contain flex-shrink-0"
          />
          <span className="text-xl font-bold whitespace-nowrap">
            {website?.ShopName}
          </span>
        </Link>

        <ul className="flex items-center gap-4 font-medium lg:hidden flex-1 justify-center">
          <li >
            <Link
              to={``}
              onClick={handleCategoryClick}
              className="hover:text-gray-700"
            >
              home
            </Link>
          </li>
          {mobileCats.map((cat: string) => (
            <li key={cat}>
              <Link
                to={`/${websiteId}?category=${encodeURIComponent(cat)}`}
                onClick={handleCategoryClick}
                className="hover:text-gray-700"
              >
                {cat}
              </Link>
            </li>
          ))}

          {hiddenCats.length > 0 && (
            <li className="relative">
              <button
                onClick={() => setMoreOpen((o) => !o)}
                className="flex items-center gap-1 hover:text-gray-700"
              >
                More <ChevronDown className="w-4 h-4" />
              </button>

              {moreOpen && (
                <ul className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-20 text-sm">
                  {hiddenCats.map((cat: string) => (
                    <li key={cat}>
                      <Link
                        to={`/${websiteId}?category=${encodeURIComponent(cat)}`}
                        className="block px-3 py-2 hover:bg-gray-100"
                        onClick={handleCategoryClick}
                      >
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )}
        </ul>

        <ul className="hidden lg:flex items-center gap-6 font-medium flex-1 justify-center">

          <li >
            <Link
              to={``}
              onClick={handleCategoryClick}
              className="hover:text-gray-700"
            >
              home
            </Link>
          </li>
          {categories.map((cat: string) => (
            <li key={cat}>
              <Link
                to={`/${websiteId}?category=${encodeURIComponent(cat)}`}
                onClick={handleCategoryClick}
                className="hover:text-gray-700"
              >
                {cat}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 flex-shrink-0" ref={searchRef}>
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 relative">
            <SearchIcon className="w-4 h-4 text-gray-600" />

            <input
              type="text"
              value={query}
              onFocus={() => setShowSug(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSug(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              placeholder="Search"
              className="bg-transparent placeholder-gray-500 outline-none text-sm pl-2 w-28 md:w-40"
            />

            {showSug && query.trim() && suggestions.length > 0 && (
              <ul className="absolute left-0 top-full mt-1 w-full bg-white border rounded shadow z-30 text-sm max-h-60 overflow-y-auto">
                {suggestions.map((item: any) => (
                  <li key={item._id}>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setQuery(item.name);
                        navigate(
                          `/${websiteId}?q=${encodeURIComponent(item.name)}`
                        );
                        setShowSug(false);
                      }}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>



          <button
            id="bag-btn"
            onClick={() => setShowCart((v) => !v)}
            className="relative"
          >
            <ShoppingBag className="w-5 h-5" />

            {cart?.items?.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cart.items.length}
              </span>
            )}
          </button>
        </div>

        {showCart && (
          <div id="cart-popover">
            <CartPopover onClose={() => setShowCart(false)} cart={cart} />
          </div>
        )}
      </div>
    </header>
  );
}