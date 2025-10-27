import { HelpCircle, Download } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/context/UserContext";

export default function Action() {
  const { user } = useUser(); // Access the user from the UserContext

  return (
    <>
      <div className="flex items-center gap-4">
        <button className="text-gray-300 hover:text-white">
          <HelpCircle className="w-5 h-5" />
        </button>
        <button className="text-gray-300 hover:text-white">
          <Download className="w-5 h-5" />
        </button>
        {user ? (
          <Link href="/profile">
            <img
              src={user.profilePicture || "/default-profile.png"}
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </Link>
        ) : (
          <>
            <Link
              href="/?modal=login"
              className="bg-green-500 hover:bg-green-600 text-black font-bold px-4 py-2 rounded-md"
            >
              Log In
            </Link>
            <Link
              href="/?modal=signup"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-2 rounded-md"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </>
  );
}
