import { createBrowserRouter } from "react-router-dom";
import Home from "../layouts/Home";
import TraderLayout from "../layouts/TraderLayout";
import HomePage from "../pages/trader/HomePage";
import BillsPage from "../pages/trader/BillsPage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },

  {
    path: "/user",
    element: <TraderLayout />, // 👈 layout هنا
    children: [
      { index: true, path:"home",element: <HomePage /> },
      { path: "bill", element: <BillsPage /> },
      
    ],
  },

]);