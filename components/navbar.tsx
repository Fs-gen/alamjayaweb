import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import Link from "next/link";
import { MobileNav } from "./mobile-nav";
import Image from "next/image";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">
            {/* Logo untuk Desktop (lg ke atas) */}
            <Image
              width={100}
              height={100}
              src="/assets/logo.png"
              alt="Hero Background"
              className="hidden lg:block w-full h-8"
              priority
            />

            {/* Logo untuk Mobile (sm ke bawah) */}
            <Image
              width={100}
              height={100}
              src="/assets/logo-small.png?v=1"
              alt="Hero Background"
              className="block lg:hidden w-full h-8"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="#about"
              className="text-sm font-medium hover:text-blue-600"
            >
              Tentang Kami
            </Link>
            <Link
              href="#services"
              className="text-sm font-medium hover:text-blue-600"
            >
              Layanan
            </Link>
            <Link
              href="#fleet"
              className="text-sm font-medium hover:text-blue-600"
            >
              Armada
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium hover:text-blue-600"
            >
              Kontak
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex"
            >
              <Globe className="h-5 w-5" />
              <span className="sr-only">Change language</span>
            </Button>
            <Button className="hidden bg-orange-400 md:inline-flex">
              Hubungi Kami
            </Button>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
