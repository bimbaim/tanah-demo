import { Search, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50 overflow-hidden">
      {/* Modern geometric background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-[#d2ae6d]/20 to-[#847059]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-[#847059]/15 to-[#d2ae6d]/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#d2ae6d]/10 to-[#847059]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23847059' fill-opacity='1'%3E%3Cpath d='M0 0h1v1H0V0zm20 0h1v1h-1V0zm0 20h1v1h-1v-1zM0 20h1v1H0v-1z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="max-w-5xl mx-auto">
          {/* Modern Hero Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#847059]/20 shadow-sm">
              <span className="text-sm text-[#847059] font-medium">✨ Platform #1 untuk Tanah di Indonesia</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl leading-tight">
              <span className="block text-gray-900 mb-4">Temukan</span>
              <span className="block bg-gradient-to-r from-[#847059] via-[#a08968] to-[#d2ae6d] bg-clip-text text-transparent">
                Tanah Impian
              </span>
              <span className="block text-gray-700 text-4xl md:text-5xl lg:text-6xl mt-4">Anda Disini</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Jelajahi ribuan pilihan lahan terbaik dari Sabang sampai Merauke. 
              Platform modern yang menghubungkan pemilik tanah dengan pencari lahan ideal.
            </p>
          </div>

          {/* Modern Search Form */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#847059]/10 to-[#d2ae6d]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#847059] h-6 w-6" />
                    <Input
                      type="text"
                      placeholder="Masukkan lokasi, kota, atau provinsi yang diinginkan..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-14 h-14 text-lg border-2 border-gray-200 rounded-2xl focus:border-[#847059] focus:ring-4 focus:ring-[#847059]/20 bg-white/50 backdrop-blur-sm transition-all duration-300"
                    />
                  </div>
                </div>
                <Button 
                  size="lg"
                  className="h-14 px-10 text-lg bg-gradient-to-r from-[#847059] to-[#d2ae6d] hover:from-[#6b5d47] hover:to-[#c49d5a] text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Search className="h-6 w-6 mr-3" />
                  Cari Sekarang
                </Button>
              </div>
            </div>
          </div>

          {/* Modern trust indicators */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">100% Terverifikasi</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Proses Aman</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-[#d2ae6d] rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Support 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-[#d2ae6d] rounded-full opacity-40 animate-bounce" style={{animationDelay: '0s'}}></div>
      <div className="absolute top-1/3 right-16 w-3 h-3 bg-[#847059] rounded-full opacity-40 animate-bounce" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-[#d2ae6d] rounded-full opacity-40 animate-bounce" style={{animationDelay: '2s'}}></div>
    </section>
  );
}