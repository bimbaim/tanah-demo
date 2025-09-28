import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import logoImage from "figma:asset/ead88d784bd65f38044e571b90287bbedfe10785.png";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src={logoImage} 
                alt="Tanah.co.id" 
                className="h-8 w-auto brightness-0 invert"
              />
              <span className="text-xl font-semibold">.co.id</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Platform terpercaya untuk jual beli dan sewa tanah di seluruh Indonesia. 
              Menghubungkan pemilik tanah dengan calon pembeli dan penyewa.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Cari Tanah
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Jual Tanah
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Sewa Tanah
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg mb-4">Kategori Tanah</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tanah Pertanian
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tanah Komersial
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tanah Residensial
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tanah Industri
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tanah Perkebunan
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#d2ae6d] transition-colors">
                  Tanah Wisata
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-4">Kontak Kami</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#d2ae6d] flex-shrink-0 mt-0.5" />
                <p className="text-gray-300">
                  Jl. Sudirman No. 123<br />
                  Jakarta Pusat 10220<br />
                  Indonesia
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#d2ae6d]" />
                <p className="text-gray-300">+62 21-1234-5678</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#d2ae6d]" />
                <p className="text-gray-300">info@tanah.co.id</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Tanah.co.id. Hak cipta dilindungi undang-undang.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] text-sm transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] text-sm transition-colors">
                Syarat & Ketentuan
              </a>
              <a href="#" className="text-gray-400 hover:text-[#d2ae6d] text-sm transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}