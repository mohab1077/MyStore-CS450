import { Link, useParams } from "react-router-dom";
import { Phone, Store, FileText } from "lucide-react";
import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";

export default function ContactUsPage() {
  const { websiteId } = useParams();

  const { data: website, isLoading, isError } = useGetWebsite(websiteId || "");

  if (isLoading) {
    return <p className="p-8">Loading contact info...</p>;
  }

  if (isError || !website) {
    return <p className="p-8 text-red-500">Failed to load shop info</p>;
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 space-y-6 animate-fade-in">
      <h1 className="text-2xl font-semibold">About Us</h1>

      <div className="border rounded-lg p-5 space-y-6">
        <div className="flex items-center gap-4">
          <Link to={`/${websiteId}`}>
            <img
              src={website.logo || "/placeholder.png"}
              alt={website.ShopName || "Shop"}
              className="w-14 h-14 rounded object-cover border"
            />
          </Link>

          <div>
            <p className="font-medium text-lg">{website.ShopName}</p>
            <p className="text-xs text-gray-600">Store information</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div className="border rounded-lg p-4 space-y-1">
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <Store className="w-4 h-4" />
              <span>Store Name</span>
            </div>
            <p className="font-medium">{website.ShopName}</p>
          </div>

          <div className="border rounded-lg p-4 space-y-1">
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <Phone className="w-4 h-4" />
              <span>Phone Number</span>
            </div>
            <p className="font-medium">{website.shopNumber || "Not available"}</p>
          </div>

          <div className="border rounded-lg p-4 space-y-1 sm:col-span-2">
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <FileText className="w-4 h-4" />
              <span>Description</span>
            </div>
            <p className="font-medium leading-relaxed">
              {website.description || "No description available"}
            </p>
          </div>
        </div>

        
      </div>
    </section>
  );
}