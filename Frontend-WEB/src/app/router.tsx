import { createBrowserRouter } from "react-router-dom";
import Home from "../layouts/Home";
import TraderLayout from "../layouts/TraderLayout";
import HomePage from "../pages/trader/HomePage";
import BillsPage from "../pages/trader/BillsPage";
import Analysis from "../pages/trader/AnalysisPage";
import CoponsPage from "../pages/trader/CoponsPage";
import CustomerPage from "../pages/trader/CustomerPage";
import DesignPage from "../pages/trader/DesignPage";
import OrdersPage from "../pages/trader/OrdersPage";
import PaymentsPage from "../pages/trader/PaymentsPage";
import ProductPage from "../pages/trader/ProductPage";
import ShopInfoPage from "../pages/trader/ShopInfoPage";
import CreateShopPage from "../pages/trader/CreateShopPage";
import SelectShopPage from "../pages/trader/SelectShopPage";
import { StoreProtectedRoute } from "./ProtectedRoutes/StoreProtectedRoute";
import { ProtectedRoute } from "./ProtectedRoutes/ProtectedRoute";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },

  {
    element: <StoreProtectedRoute />,
    children: [{
      path: "/user",
      element: <TraderLayout />, // 👈 layout هنا
      children: [
        { index: true, path: "home", element: <HomePage /> },
        { path: "invoices", element: <BillsPage /> },
        { path: "analysis", element: <Analysis /> },
        { path: "offers", element: <CoponsPage /> },
        { path: "customers", element: <CustomerPage /> },
        { path: "design", element: <DesignPage /> },
        { path: "order", element: <OrdersPage /> },
        { path: "payments", element: <PaymentsPage /> },
        { path: "products", element: <ProductPage /> },
        { path: "info", element: <ShopInfoPage /> },

      ],
    },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/choose",
        element: <SelectShopPage />,
      },
      {
        path: "/create",
        element: <CreateShopPage />,
      },
    ],
  },

]);