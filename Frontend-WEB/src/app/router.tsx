import { createBrowserRouter } from "react-router-dom";
import Home from "../layouts/Home";
import TraderLayout from "../layouts/TraderLayout";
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
import EditUserInfoPage from "../pages/trader/TraderInfoPage";
import ChangePasswordPage from "../pages/trader/ChangePassPage";
import PasswordResetFlow from "../components/common/ForgetPass";
import { ProtectedRouteadmin } from "./ProtectedRoutes/ProtectedRouteAdmin";
import AdminLayout from "../layouts/AdminLayout";
import ShopMangPage from "../pages/admin/ShopMangPage";
import InvoicesPage from "../pages/admin/InvoicesPage";
import BankMangPage from "../pages/admin/BankMangPage";
import BillsMangPage from "../pages/admin/BillsMangPage";
import PriceMangPage from "../pages/admin/PriceMangPage";
import TicketsPage from "../pages/admin/TicketsPage";
import AdminAnalysis from "../pages/admin/AnalysisPage";
import ProductView from "../components/customers/Product";
import BagPage from "../components/customers/Cart";
import AuthPage from "../components/customers/Login";
import ResetPasswordPage from "../components/customers/ForgetPass";
import SignupPage from "../components/customers/Signup";
import Myorder from "../components/customers/Myorder";
import EditCustomerPage from "../components/customers/EditInfo";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/forget",
    element: <PasswordResetFlow />
  },

  {
    element: <StoreProtectedRoute />,
    children: [{
      path: "/user",
      element: <TraderLayout />, // 👈 layout هنا
      children: [
        { index: true, path: "order", element: <OrdersPage /> },
        { path: "invoices", element: <BillsPage /> },
        { path: "analysis", element: <Analysis /> },
        { path: "offers", element: <CoponsPage /> },
        { path: "customers", element: <CustomerPage /> },
        { path: "design", element: <DesignPage /> },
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
      {
        path: "/account",
        element: <EditUserInfoPage />,
      },
      {
        path: "/password",
        element: <ChangePasswordPage />,
      },
    ],
  },
  {
    element: <ProtectedRouteadmin />,
    children: [{
      path: "/admin",
      element: <AdminLayout />, // 👈 layout هنا
      children: [
        { index: true, path: "shop", element: <ShopMangPage /> },
        { path: "invoices", element: <InvoicesPage /> },
        { path: "banks", element: <BankMangPage /> },
        { path: "bills", element: <BillsMangPage /> },
        { path: "price", element: <PriceMangPage /> },
        { path: "tickets", element: <TicketsPage /> },
        { path: "analysis", element: <AdminAnalysis /> },

      ],
    },
    ],

  },

  {
    element: <ProtectedRouteadmin />,
    children: [
      {
        path: "admin/password",
        element: <ChangePasswordPage />,
      },

    ],
  },

  {
    path :"/customer" ,
    element: <EditCustomerPage />

  }


]);