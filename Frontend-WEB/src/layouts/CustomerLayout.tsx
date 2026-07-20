// Layout.tsx
import { Outlet, useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useGetWebsite } from "../features/shop/hooks/usegetwebsite";


export default function Layout() {

  const { websiteId } = useParams();

  const { data: website, isLoading } = useGetWebsite(websiteId || "");

  if (isLoading) return null;
  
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