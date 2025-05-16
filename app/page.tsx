import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Clock,
  Shield,
  Trophy,
  Users,
  Car,
  CheckCircle,
} from "lucide-react";
import Image from "next/image";
import { VehicleCarousel } from "@/components/vehicle-carousel";
import { ClientLogos } from "@/components/client-logos";
import { StatisticCard } from "@/components/statistic-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section - Updated for better mobile display */}
      <section className="relative min-h-[600px] md:h-[85vh] flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/90 to-orange-500/60">
          <Image
            src="/placeholder.svg"
            alt="Hero Background"
            fill
            className="object-cover mix-blend-overlay"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Professional Transportation Solutions
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Memberikan layanan transportasi profesional dengan standar Jepang
              untuk kepuasan pelanggan
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Button
                size="lg"
                variant="destructive"
                className="w-full sm:w-auto"
              >
                Hubungi Kami
                
              </Button> */}
              <Link href={"#service"}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-dark border-white hover:text-orange-400"
                >
                  Lihat Layanan
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Updated for mobile */}
      <section className="py-12 bg-white" id="service">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <StatisticCard
              icon={<Users className="h-6 w-6 text-orange-400" />}
              value="1000+"
              label="Pelanggan Puas"
            />
            <StatisticCard
              icon={<Car className="h-6 w-6 text-orange-400" />}
              value="500+"
              label="Unit Kendaraan"
            />
            <StatisticCard
              icon={<Clock className="h-6 w-6 text-orange-400" />}
              value="24/7"
              label="Layanan Support"
            />
            <StatisticCard
              icon={<Trophy className="h-6 w-6 text-orange-400" />}
              value="15+"
              label="Tahun Pengalaman"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50" id="about">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Tentang Alam Jaya</h2>
            <p className="text-gray-600 leading-relaxed">
              ALAM JAYA adalah perusahaan rental mobil yang didirikan dengan
              standar dan nilai-nilai yang terinspirasi dari pengalaman kerja di
              Jepang. Kami mengedepankan kedisiplinan tinggi dan komitmen untuk
              memberikan layanan terbaik.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <Shield className="h-12 w-12 text-orange-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Keamanan Terjamin</h3>
              <p className="text-gray-600">
                Seluruh armada kami dilengkapi dengan peralatan keamanan standar
                dan dirawat secara berkala
              </p>
            </Card>
            <Card className="p-6">
              <Clock className="h-12 w-12 text-orange-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Respon Cepat</h3>
              <p className="text-gray-600">
                Layanan darurat 24/7 dengan response time 20 menit untuk
                kebutuhan mendadak
              </p>
            </Card>
            <Card className="p-6">
              <CheckCircle className="h-12 w-12 text-orange-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Kualitas Terpercaya</h3>
              <p className="text-gray-600">
                Standar pelayanan Jepang dengan armada berkualitas dan staff
                profesional
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section - Updated tabs for mobile */}
      <section className="py-20 bg-white" id="services">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Layanan Kami
            </h2>
            <p className="text-gray-600">
              Solusi transportasi lengkap untuk berbagai kebutuhan bisnis dan
              personal Anda
            </p>
          </div>
          <Tabs defaultValue="passenger" className="max-w-4xl mx-auto">
            <TabsList className="grid grid-cols-3 mb-8 w-full">
              <TabsTrigger value="passenger" className="text-sm md:text-center">
                Passenger
              </TabsTrigger>
              <TabsTrigger value="logistics" className="text-sm md:text-center">
                Logistics
              </TabsTrigger>
              <TabsTrigger value="workshop" className="text-sm md:text-center">
                Workshop
              </TabsTrigger>
            </TabsList>
            <TabsContent value="passenger" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Divisi Passenger</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400 flex-shrink-0" />
                      <span>Kendaraan Jemputan Karyawan</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Rental Kendaraan Lepas Kunci</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Rental Kendaraan Pariwisata</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Jasa Sewa Driver</span>
                    </li>
                  </ul>
                </div>
                <Image
                  src="/placeholder.svg"
                  alt="Passenger Services"
                  width={400}
                  height={300}
                  className="rounded-lg w-full"
                />
              </div>
            </TabsContent>
            <TabsContent value="logistics" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Divisi Logistics</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Trucking Services</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Vessels</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Cargo Management</span>
                    </li>
                  </ul>
                </div>
                <Image
                  src="/placeholder.svg"
                  alt="Logistics Services"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </TabsContent>
            <TabsContent value="workshop" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Workshop Services</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Servis Berkala</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Body Repair & Painting</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>Spooring & Balancing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-orange-400" />
                      <span>AC Service</span>
                    </li>
                  </ul>
                </div>
                <Image
                  src="/placeholder.svg"
                  alt="Workshop Services"
                  width={400}
                  height={300}
                  className="rounded-lg"
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Vehicle Fleet Section */}
      <section className="py-20 bg-gray-50" id="fleet">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Armada Kami</h2>
            <p className="text-gray-600">
              Berbagai pilihan kendaraan berkualitas untuk memenuhi kebutuhan
              Anda
            </p>
          </div>
          <VehicleCarousel />
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Klien Kami</h2>
            <p className="text-gray-600">
              Dipercaya oleh perusahaan-perusahaan terkemuka
            </p>
          </div>
          <ClientLogos />
        </div>
      </section>

      {/* Contact Section - Updated for mobile */}
      <section className="py-20 bg-blue-950 text-white" id="contact">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">
                  Hubungi Kami
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-blue-400 flex-shrink-0" />
                    <p className="text-gray-300 text-sm md:text-base">
                      Jl. Interchange Tol Karawang Barat, Jl. Raya Desa
                      Purwadana, Graha Festivale Blok VB 12A, Karawang
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Phone className="h-6 w-6 text-blue-400" />
                    <p className="text-gray-300">0267 - 600440</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="h-6 w-6 text-blue-400" />
                    <p className="text-gray-300">alamjayatrans@gmail.com</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 p-6 md:p-8 rounded-lg backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-6">Contact Persons</h3>
                <ul className="space-y-4">
                  <li className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm md:text-base">
                        H. Makmur (Direktur)
                      </p>
                      <p className="text-sm text-gray-300">+62 813-8296-5179</p>
                    </div>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm md:text-base">
                        Musyafir (General Manager)
                      </p>
                      <p className="text-sm text-gray-300">+62 811-8706-271</p>
                    </div>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm md:text-base">
                        Bayu Nugraha (Manager Adm)
                      </p>
                      <p className="text-sm text-gray-300">+62 818-1868-6514</p>
                    </div>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm md:text-base">
                        H. Agus (Logistik)
                      </p>
                      <p className="text-sm text-gray-300">+62 852-1801-8332</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Updated for mobile */}
      <Footer />
    </div>
  );
}
