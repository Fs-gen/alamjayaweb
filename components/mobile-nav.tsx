import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <nav className="flex flex-col gap-4">
          <SheetTrigger asChild>
            <Link
              href="#about"
              className="block px-2 py-1 text-lg hover:text-blue-600"
            >
              Tentang Kami
            </Link>
          </SheetTrigger>

          <SheetTrigger asChild>
            <Link
              href="#services"
              className="block px-2 py-1 text-lg hover:text-blue-600"
            >
              Layanan
            </Link>
          </SheetTrigger>

          <SheetTrigger asChild>
            <Link
              href="#fleet"
              className="block px-2 py-1 text-lg hover:text-blue-600"
            >
              Armada
            </Link>
          </SheetTrigger>

          <SheetTrigger asChild>
            <Link
              href="#contact"
              className="block px-2 py-1 text-lg hover:text-blue-600"
            >
              Kontak
            </Link>
          </SheetTrigger>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
