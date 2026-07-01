import { Link, useParams } from "react-router-dom";
import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";
import { Phone } from "lucide-react";

export default function Footer() {
    const { websiteId } = useParams();

    const { data: website } = useGetWebsite(websiteId || "");

    return (
        <footer className="border-t bg-white mt-10">
            <div className="max-w-4xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3 text-sm">


                {/* Navigation */}
                <nav className="flex items-center gap-4 text-gray-600">

                    <Link
                        to={`/${websiteId}/tickit`}
                        className="hover:text-black transition"
                    >
                       Help Center
                    </Link>
                </nav>

                

                {/* Copyright */}
                <span className="text-xs text-gray-500">
                    © {new Date().getFullYear()} {website?.ShopName}
                </span>

                {/* Powered */}
                <span className="text-xs text-gray-400">
                    Powered by MyStore
                </span>
            </div>
        </footer>
    );
}