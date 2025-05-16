import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">ALAM JAYA</h3>
            <p className="text-sm">Solusi transportasi profesional dengan standar layanan Jepang</p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:text-white">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-white">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-white">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-white">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Layanan</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm hover:text-white block">
                  Passenger Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-white block">
                  Logistics
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-white block">
                  Workshop
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Perusahaan</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm hover:text-white block">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-white block">
                  Karir
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-white block">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Newsletter</h3>
            <p className="text-sm">Dapatkan informasi terbaru dari kami</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input type="email" placeholder="Email address" className="bg-gray-800 border-gray-700" />
              <Button className="w-full sm:w-auto">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} PT Alam Jaya Graha Karawang. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

