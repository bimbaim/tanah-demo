import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import logoImage from "figma:asset/ead88d784bd65f38044e571b90287bbedfe10785.png";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-lg shadow-sm border-b border-gray-100/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <img 
                src={logoImage} 
                alt="Tanah.co.id" 
                className="h-10 w-auto"
              />
              <span className="text-2xl font-semibold text-[#847059]">.co.id</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-[#847059] transition-colors duration-200 font-medium relative group">
              Beranda
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#847059] to-[#d2ae6d] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-[#847059] transition-colors duration-200 font-medium relative group">
              Cari Tanah
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#847059] to-[#d2ae6d] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-[#847059] transition-colors duration-200 font-medium relative group">
              Jual Tanah
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#847059] to-[#d2ae6d] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-[#847059] transition-colors duration-200 font-medium relative group">
              Sewa Tanah
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#847059] to-[#d2ae6d] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-[#847059] transition-colors duration-200 font-medium relative group">
              Tentang Kami
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#847059] to-[#d2ae6d] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-[#847059] transition-colors duration-200 font-medium relative group">
              Kontak
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#847059] to-[#d2ae6d] group-hover:w-full transition-all duration-300"></span>
            </a>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="text-[#847059] hover:text-[#6b5d47] hover:bg-[#847059]/10 font-medium"
            >
              Masuk
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#847059] to-[#d2ae6d] hover:from-[#6b5d47] hover:to-[#c49d5a] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-xl"
            >
              Daftar Gratis
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-6 space-y-1 bg-white/95 backdrop-blur-lg border-t border-gray-100">
              <a href="#" className="block px-4 py-3 text-gray-700 hover:text-[#847059] hover:bg-[#847059]/5 rounded-lg transition-colors font-medium">
                Beranda
              </a>
              <a href="#" className="block px-4 py-3 text-gray-700 hover:text-[#847059] hover:bg-[#847059]/5 rounded-lg transition-colors font-medium">
                Cari Tanah
              </a>
              <a href="#" className="block px-4 py-3 text-gray-700 hover:text-[#847059] hover:bg-[#847059]/5 rounded-lg transition-colors font-medium">
                Jual Tanah
              </a>
              <a href="#" className="block px-4 py-3 text-gray-700 hover:text-[#847059] hover:bg-[#847059]/5 rounded-lg transition-colors font-medium">
                Sewa Tanah
              </a>
              <a href="#" className="block px-4 py-3 text-gray-700 hover:text-[#847059] hover:bg-[#847059]/5 rounded-lg transition-colors font-medium">
                Tentang Kami
              </a>
              <a href="#" className="block px-4 py-3 text-gray-700 hover:text-[#847059] hover:bg-[#847059]/5 rounded-lg transition-colors font-medium">
                Kontak
              </a>
              <div className="flex flex-col space-y-3 px-4 pt-4">
                <Button 
                  variant="ghost" 
                  className="justify-start text-[#847059] hover:text-[#6b5d47] hover:bg-[#847059]/10 font-medium"
                >
                  Masuk
                </Button>
                <Button 
                  className="justify-start bg-gradient-to-r from-[#847059] to-[#d2ae6d] hover:from-[#6b5d47] hover:to-[#c49d5a] text-white shadow-lg rounded-xl"
                >
                  Daftar Gratis
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}