import { MapPin, Users, Shield, CheckCircle, Award, TrendingUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function AboutUs() {
  const features = [
    {
      icon: MapPin,
      title: "38 Provinsi",
      description: "Jangkauan ke seluruh provinsi di Indonesia untuk memberikan akses terluas kepada calon pembeli dan penyewa tanah.",
      gradient: "from-emerald-500 via-teal-500 to-cyan-500",
      stat: "100%",
      statLabel: "Coverage"
    },
    {
      icon: Users,
      title: "500+ Agen",
      description: "Tim agen profesional dan berpengalaman siap membantu Anda menemukan tanah yang sesuai dengan kebutuhan.",
      gradient: "from-blue-500 via-indigo-500 to-purple-500",
      stat: "24/7",
      statLabel: "Support"
    },
    {
      icon: Shield,
      title: "100% Profesional",
      description: "Komitmen penuh terhadap profesionalisme dan kepercayaan dalam setiap transaksi jual beli dan sewa tanah.",
      gradient: "from-[#847059] via-[#a08968] to-[#d2ae6d]",
      stat: "99.9%",
      statLabel: "Trusted"
    }
  ];

  const stats = [
    { icon: Award, number: "15+", label: "Tahun Pengalaman", gradient: "from-amber-500 to-orange-500" },
    { icon: TrendingUp, number: "50,000+", label: "Transaksi Sukses", gradient: "from-green-500 to-emerald-500" },
    { icon: Users, number: "98%", label: "Kepuasan Klien", gradient: "from-blue-500 to-indigo-500" },
    { icon: Shield, number: "100%", label: "Aman & Legal", gradient: "from-[#847059] to-[#d2ae6d]" },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[#d2ae6d]/10 to-[#847059]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-[#847059]/5 to-[#d2ae6d]/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#847059]/10 to-[#d2ae6d]/10 rounded-full border border-[#847059]/20 mb-6">
            <span className="text-sm text-[#847059] font-medium">🏆 Tentang Kami</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-gray-900 via-[#847059] to-[#d2ae6d] bg-clip-text text-transparent">
            Mengapa Memilih Kami?
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Tanah.co.id adalah platform terdepan yang menghubungkan pemilik tanah dengan calon pembeli 
            dan penyewa di seluruh Indonesia dengan standar profesional tertinggi.
          </p>
        </div>

        {/* Feature Cards - Modern Design */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/80 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-8 relative">
                {/* Gradient background overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Icon with modern styling */}
                <div className="relative mb-8">
                  <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-10 w-10 text-white" />
                  </div>
                  
                  {/* Floating stat */}
                  <div className="absolute -top-2 -right-2 bg-white rounded-full px-3 py-1 shadow-lg border-2 border-gray-100">
                    <div className={`text-sm bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent font-bold`}>
                      {feature.stat}
                    </div>
                    <div className="text-xs text-gray-500">{feature.statLabel}</div>
                  </div>
                </div>

                <h3 className="text-2xl mb-4 text-gray-800 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {feature.description}
                </p>

                {/* Modern accent line */}
                <div className={`mt-6 h-1 w-20 mx-auto bg-gradient-to-r ${feature.gradient} rounded-full`}></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose Us Section - Redesigned */}
        <div className="bg-gradient-to-br from-[#847059]/5 via-white to-[#d2ae6d]/5 rounded-3xl p-8 md:p-16 border border-[#847059]/10 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl mb-8 bg-gradient-to-r from-gray-900 to-[#847059] bg-clip-text text-transparent">
                Platform Terpercaya #1 di Indonesia
              </h3>
              <div className="space-y-6">
                {[
                  "Verifikasi legal dan sertifikat tanah yang ketat",
                  "Proses transaksi yang aman dan transparan", 
                  "Dukungan customer service 24/7",
                  "Database tanah terlengkap di Indonesia"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-[#847059] group-hover:scale-110 transition-transform duration-200" />
                    </div>
                    <p className="text-gray-700 group-hover:text-[#847059] transition-colors duration-200">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Grid - Modern Layout */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100/50"
                >
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className={`text-2xl md:text-3xl mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    {stat.number}
                  </div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}