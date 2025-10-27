"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Search, HelpCircle, Download, Upload, Home } from "lucide-react";
import Link from "next/link";
import Modal from "@/components/ui/Modal";
import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";
import Logo from "../Logo";
import Navigation from "../Navigation";
import Action from "../Action";

export default function SpotifyHeader({ user }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const modalType = searchParams.get("modal");

  const closeModal = () => {
    router.push("/", { shallow: true });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Logo/>

        {/* Search */}
        

        {/* Navigation */}
        <Navigation/>

        {/* Actions */}
        <Action/>
      </div>

      {/* Modals */}
      {modalType === "login" && (
        <Modal isOpen={true} onClose={closeModal}>
          <LoginForm onClose={closeModal} />
        </Modal>
      )}
      {modalType === "signup" && (
        <Modal isOpen={true} onClose={closeModal}>
          <SignupForm onClose={closeModal} />
        </Modal>
      )}
    </header>
  );
}
