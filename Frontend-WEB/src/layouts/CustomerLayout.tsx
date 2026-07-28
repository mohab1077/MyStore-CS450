// Layout.tsx
import { Outlet, useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useGetWebsite } from "../features/shop/hooks/usegetwebsite";


export default function Layout() {

  const { websiteId } = useParams();

  const { data: website, isLoading, isError } = useGetWebsite(websiteId || "");

  if (isLoading) {
    return null;
  }
  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-xl font-semibold">
          Shop not found.
        </h1>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: website?.themes?.bgColor ?? "#ffffff", }}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}