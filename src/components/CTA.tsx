import { ArrowRight, Phone, Mail, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

export function CTA() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#847059] via-[#9b7c63] to-[#d2ae6d]"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      ></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center text-white">
          {/* Compact header */}
          <div className="inline-flex items-center px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
            <Sparkles className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Mulai Sekarang</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
            <span className="block">Siap Menemukan</span>
            <span className="block text-white/90">Tanah Impian Anda?</span>
          </h2>
          
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Bergabunglah dengan ribuan pengguna yang telah mempercayakan kebutuhan tanah mereka kepada kami.
          </p>

          {/* Compact CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg"
              className="group bg-white text-[#847059] hover:bg-gray-50 px-8 py-3 text-lg min-w-[200px] rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <span className="mr-2">Mulai Pencarian</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white/50 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-3 text-lg min-w-[200px] rounded-xl transition-all duration-300 hover:scale-105"
            >
              Jual Tanah Anda
            </Button>
          </div>

          {/* Compact Contact & Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-center space-x-2">
                <Phone className="h-5 w-5 text-white" />
                <div className="text-sm">
                  <p className="text-white/80">Hubungi</p>
                  <p className="font-semibold">+62 21-1234-5678</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-center space-x-2">
                <Mail className="h-5 w-5 text-white" />
                <div className="text-sm">
                  <p className="text-white/80">Email</p>
                  <p className="font-semibold">info@tanah.co.id</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 text-center">
              <div className="text-2xl font-bold mb-1">10,000+</div>
              <p className="text-white/80 text-sm">Listing Aktif</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 text-center">
              <div className="text-2xl font-bold mb-1">24/7</div>
              <p className="text-white/80 text-sm">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}