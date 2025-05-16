import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const vehicles = [
  {
    name: "Vehicle 1",
    category: "Category A",
    image: "/placeholder.svg",
  },
  {
    name: "Vehicle 2",
    category: "Category B",
    image: "/placeholder.svg",
  },
  {
    name: "Vehicle 3",
    category: "Category C",
    image: "/placeholder.svg",
  },
  {
    name: "Vehicle 4",
    category: "Category A",
    image: "/placeholder.svg",
  },
  {
    name: "Vehicle 5",
    category: "Category B",
    image: "/placeholder.svg",
  },
  {
    name: "Vehicle 6",
    category: "Category C",
    image: "/placeholder.svg",
  },
]

export function VehicleCarousel() {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full max-w-5xl mx-auto"
    >
      <CarouselContent>
        {vehicles.map((vehicle, index) => (
          <CarouselItem key={index} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-4 md:p-6">
                  <div className="space-y-3">
                    <Image
                      src={vehicle.image || "/placeholder.svg"}
                      alt={vehicle.name}
                      width={300}
                      height={200}
                      className="rounded-lg w-full"
                    />
                    <div className="text-center">
                      <h3 className="font-bold text-sm md:text-base">{vehicle.name}</h3>
                      <p className="text-xs md:text-sm text-gray-500">{vehicle.category}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  )
}

