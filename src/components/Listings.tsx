import { useState } from "react";
import { MapPin, Eye, Heart, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

export function Listings() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filters = ["All", "Jual", "Sewa"];

  // Mock data untuk listings
  const mockListings = [
    {
      id: 1,
      title: "Tanah Pertanian Premium Subang",
      location: "Subang, Jawa Barat",
      price: "Rp 250.000.000",
      area: "2,500 m²",
      type: "Jual",
      category: "Pertanian",
      image: "https://images.unsplash.com/photo-1758486159074-86c9183394d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMGZpZWxkfGVufDF8fHx8MTc1ODk3MjI4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      views: 234,
      description: "Tanah pertanian subur dengan akses jalan yang baik"
    },
    {
      id: 2,
      title: "Lahan Kavling Siap Bangun",
      location: "Bogor, Jawa Barat",
      price: "Rp 15.000.000/bulan",
      area: "1,000 m²",
      type: "Sewa",
      category: "Komersial",
      image: "https://images.unsplash.com/photo-1627235071534-7229195ad1d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXB0eSUyMGxhbmQlMjBwbG90JTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzU4OTcyMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 189,
      description: "Kavling strategis untuk pembangunan ruko atau kantor"
    },
    {
      id: 3,
      title: "Tanah Perumahan Ekslusif",
      location: "Bandung, Jawa Barat",
      price: "Rp 180.000.000",
      area: "800 m²",
      type: "Jual",
      category: "Residensial",
      image: "https://images.unsplash.com/photo-1706906466882-c38d32b630fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZXNpZGVudGlhbCUyMGxhbmQlMjBwcm9wZXJ0eXxlbnwxfHx8fDE3NTg5NzIyODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 456,
      description: "Tanah untuk perumahan dengan view pegunungan"
    },
    {
      id: 4,
      title: "Lahan Komersial Strategis",
      location: "Jakarta Selatan, DKI Jakarta",
      price: "Rp 50.000.000/bulan",
      area: "1,500 m²",
      type: "Sewa",
      category: "Komersial",
      image: "https://images.unsplash.com/photo-1638969992043-deaf7ff8a445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc1ODk2ODE2NHww&ixlib=rb-4.1.0&q=80&w=1080",
      views: 672,
      description: "Lahan strategis di pusat kota untuk bisnis"
    },
    {
      id: 5,
      title: "Tanah Tropika Estate",
      location: "Bali, Indonesia",
      price: "Rp 450.000.000",
      area: "3,000 m²",
      type: "Jual",
      category: "Resort",
      image: "https://images.unsplash.com/photo-1699754482676-29a656a3c236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cm9waWNhbCUyMGxhbmQlMjBwcm9wZXJ0eSUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NTg5NzIyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 890,
      description: "Tanah premium dengan pemandangan alam yang indah"
    },
    {
      id: 6,
      title: "Sawah Produktif Terasering",
      location: "Yogyakarta, DIY",
      price: "Rp 8.000.000/bulan",
      area: "5,000 m²",
      type: "Sewa",
      category: "Pertanian",
      image: "https://images.unsplash.com/photo-1552301726-548e12c4097c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyaWNlJTIwZmllbGQlMjBpbmRvbmVzaWElMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NTg5NzIyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 123,
      description: "Sawah terasering dengan sistem irigasi yang baik"
    },
    {
      id: 7,
      title: "Tanah Industri Karawang",
      location: "Karawang, Jawa Barat",
      price: "Rp 320.000.000",
      area: "4,000 m²",
      type: "Jual",
      category: "Industri",
      image: "https://images.unsplash.com/photo-1627235071534-7229195ad1d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXB0eSUyMGxhbmQlMjBwbG90JTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzU4OTcyMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 345,
      description: "Tanah siap untuk pembangunan pabrik atau gudang"
    },
    {
      id: 8,
      title: "Lahan Perkebunan Kelapa Sawit",
      location: "Medan, Sumatera Utara",
      price: "Rp 25.000.000/bulan",
      area: "10,000 m²",
      type: "Sewa",
      category: "Perkebunan",
      image: "https://images.unsplash.com/photo-1758486159074-86c9183394d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMGZpZWxkfGVufDF8fHx8MTc1ODk3MjI4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      views: 567,
      description: "Lahan perkebunan produktif dengan akses jalan mudah"
    },
    {
      id: 9,
      title: "Tanah Pantai Lombok",
      location: "Lombok, Nusa Tenggara Barat",
      price: "Rp 750.000.000",
      area: "2,000 m²",
      type: "Jual",
      category: "Wisata",
      image: "https://images.unsplash.com/photo-1699754482676-29a656a3c236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cm9waWNhbCUyMGxhbmQlMjBwcm9wZXJ0eSUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NTg5NzIyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 1234,
      description: "Tanah tepi pantai ideal untuk resort atau villa"
    },
    {
      id: 10,
      title: "Lahan Parkir Komersial",
      location: "Surabaya, Jawa Timur",
      price: "Rp 18.000.000/bulan",
      area: "1,200 m²",
      type: "Sewa",
      category: "Komersial",
      image: "https://images.unsplash.com/photo-1638969992043-deaf7ff8a445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc1ODk2ODE2NHww&ixlib=rb-4.1.0&q=80&w=1080",
      views: 432,
      description: "Lahan strategis untuk parkir di pusat perbelanjaan"
    },
    {
      id: 11,
      title: "Tanah Persawahan Jember",
      location: "Jember, Jawa Timur",
      price: "Rp 95.000.000",
      area: "3,500 m²",
      type: "Jual",
      category: "Pertanian",
      image: "https://images.unsplash.com/photo-1552301726-548e12c4097c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyaWNlJTIwZmllbGQlMjBpbmRvbmVzaWElMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NTg5NzIyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 198,
      description: "Sawah produktif dengan hasil panen yang stabil"
    },
    {
      id: 12,
      title: "Kavling Perumahan Bekasi",
      location: "Bekasi, Jawa Barat",
      price: "Rp 12.000.000/bulan",
      area: "600 m²",
      type: "Sewa",
      category: "Residensial",
      image: "https://images.unsplash.com/photo-1706906466882-c38d32b630fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZXNpZGVudGlhbCUyMGxhbmQlMjBwcm9wZXJ0eXxlbnwxfHx8fDE3NTg5NzIyODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      views: 321,
      description: "Kavling siap bangun di komplek perumahan elit"
    }
  ];

  const filteredListings = activeFilter === "All" 
    ? mockListings 
    : mockListings.filter(listing => listing.type === activeFilter);

  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredListings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentListings = filteredListings.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            Listing Terbaru
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Jelajahi ribuan pilihan tanah dan lahan terbaik dari seluruh Indonesia
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg shadow-sm border border-gray-200 p-1">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "ghost"}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-[#847059] to-[#d2ae6d] text-white shadow-md"
                    : "text-gray-600 hover:text-[#847059]"
                }`}
                onClick={() => {
                  setActiveFilter(filter);
                  setCurrentPage(1);
                }}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {currentListings.map((listing) => (
            <Card key={listing.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white">
              <div className="relative">
                <ImageWithFallback
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge 
                    className={`${
                      listing.type === "Jual" 
                        ? "bg-green-500 hover:bg-green-600" 
                        : "bg-blue-500 hover:bg-blue-600"
                    } text-white`}
                  >
                    {listing.type}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-white/80 hover:bg-white">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center space-x-1 text-white text-sm bg-black/50 px-2 py-1 rounded">
                  <Eye className="h-3 w-3" />
                  <span>{listing.views}</span>
                </div>
              </div>
              
              <CardContent className="p-4">
                <h3 className="text-lg mb-2 text-gray-800 line-clamp-2">
                  {listing.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  {listing.location}
                </div>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {listing.description}
                </p>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg text-[#847059]">
                    {listing.price}
                  </span>
                  <span className="text-sm text-gray-500">
                    {listing.area}
                  </span>
                </div>
                <Button 
                  size="sm" 
                  className="w-full bg-gradient-to-r from-[#847059] to-[#d2ae6d] hover:from-[#6b5d47] hover:to-[#c49d5a] text-white"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Hubungi Agen
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              {[...Array(Math.min(5, totalPages))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      onClick={() => setCurrentPage(pageNum)}
                      isActive={currentPage === pageNum}
                      className="cursor-pointer"
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
              {totalPages > 5 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              <PaginationItem>
                <PaginationNext 
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </section>
  );
}