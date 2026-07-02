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
import Layout from "../layouts/CustomerLayout";
import ProductView from "../pages/customers/ProductPage";
import AuthPage from "../pages/customers/LoginPage";
import SignupPage from "../pages/customers/SignupPage";
import ForgetPassPage from "../pages/customers/ForgetPassPage";
import MyorderPage from "../pages/customers/MyorderPage";
import CartPage from "../pages/customers/CartPage";
import EditInfoPage from "../pages/customers/EditInfoPage";
import { ProtectedRouteCustomer } from "./ProtectedRoutes/ProtectedRouteCustomer";
import { AuthProviderCsm } from "../contexts/CsmProvider";
import PaymentPage from "../pages/customers/PaymentPage";
import ContactUsPage from "../pages/customers/Contactus";
import TickitPage from "../pages/customers/Tickit";
import RefundManagementPage from "../pages/admin/RefundPage";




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
        { path: "refunds", element: <RefundManagementPage /> },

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
    path: "/:websiteId",
    element: (
      <AuthProviderCsm>
        <Layout />
      </AuthProviderCsm>
    ), // 👈 layout هنا
    children: [
      { index: true, path: "", element: <ProductView /> }, /// if no shop show error ..
      { path: "login", element: <AuthPage /> }, // go later and use is authentcted
      { path: "signup", element: <SignupPage /> }, // go later and use is authentcted
      { path: "forget", element: <ForgetPassPage /> }, // go later and use is authentcted,
      { path: "contact", element: <ContactUsPage /> },
      { path: "tickit", element: <TickitPage /> },
      {
        element: <ProtectedRouteCustomer />,
        children: [
          { path: "orders", element: <MyorderPage /> },
          { path: "cart", element: <CartPage /> },
          { path: "info", element: <EditInfoPage /> },

        ],
      },

    ],
  },

  {
    path: "/:websiteId/payment",
    element: (
      <AuthProviderCsm>
        <ProtectedRouteCustomer />
      </AuthProviderCsm>
    ),
    children: [
      {
        index: true,
        element: <PaymentPage />,
      },
    ],
  },



  {
    path: "*",
    element: <h1>404 - Page Not Found</h1>,
  },

]);