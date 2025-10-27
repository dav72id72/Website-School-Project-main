import { Home, Upload } from "lucide-react";
import Link from "next/link";
import Search from "./Search";
import { Premium } from "lucide-react";

export default function Navigation() {
  return (
    <>
    <Search/>
      <nav className="flex items-center gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-gray-300 hover:text-white text-sm font-medium"
        >
          <Home className="w-5 h-5" />
          Home
        </Link>

        <Link
          href="/Premium"
          className="text-gray-300 hover:text-white text-sm font-medium"
        >
          Premium
          
        </Link>
        <a
          href="#"
          className="text-gray-300 hover:text-white text-sm font-medium"
        >
          Support
        </a>
        <a
          href="#"
          className="text-gray-300 hover:text-white text-sm font-medium"
        >
          Download
        </a>
        <Link
          href="/upload"
          className="flex items-center gap-2 text-gray-300 hover:text-white text-sm font-medium"
        >
          <Upload className="w-5 h-5" />
          Upload
        </Link>
      </nav>
    </>
  );
}
