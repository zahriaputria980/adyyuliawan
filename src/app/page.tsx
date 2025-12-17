'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Droplet, Leaf, Award, Users } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                <Droplet className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                ADY YULIAWAN
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Beranda</a>
              <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">Tentang</a>
              <a href="#products" className="text-gray-700 hover:text-orange-600 transition-colors">Produk</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Kontak</a>
              <Button className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600">
                Hubungi Kami
              </Button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Beranda</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Tentang</a>
              <a href="#products" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Produk</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-orange-600">Kontak</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                    ADY YULIAWAN
                  </span>
                  <br />
                  <span className="text-gray-900">Minuman Segar Berkualitas</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Produsen minuman ringan terpercaya yang menghadirkan kesegaran dan kualitas terbaik untuk setiap kesempatan Anda.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white px-8 py-3">
                  Lihat Produk Kami
                </Button>
                <Button size="lg" variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
                  Hubungi Kami
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-gray-600">Berkualitas</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Leaf className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600">Alami</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-gray-600">Terpercaya</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-3xl overflow-hidden">
                <img 
                  src="/beverages.jpg" 
                  alt="Minuman Ringan ADY YULIAWAN" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-8">
                  <div className="text-center text-white">
                    <p className="text-2xl font-bold">Kesegaran dalam Setiap Tetes</p>
                    <p className="text-lg">Kualitas Terjamin, Rasa Istimewa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Produksi <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">Berkualitas</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Fasilitas produksi kami dilengkapi dengan teknologi modern dan memenuhi standar kualitas tertinggi untuk memastikan setiap produk yang kami hasilkan aman dan berkualitas.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sertifikasi Halal</h4>
                    <p className="text-sm text-gray-600">Terjamin kehalalannya</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Bahan Alami</h4>
                    <p className="text-sm text-gray-600">Tanpa pengawet berbahaya</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Tenaga Ahli</h4>
                    <p className="text-sm text-gray-600">Profesional berpengalaman</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Droplet className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Quality Control</h4>
                    <p className="text-sm text-gray-600">Kontrol kualitas ketat</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src="/factory.jpg" 
                  alt="Fasilitas Produksi ADY YULIAWAN" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">ADY YULIAWAN</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami adalah produsen minuman ringan yang berkomitmen untuk menyediakan produk berkualitas tinggi dengan rasa yang segar dan memuaskan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto flex items-center justify-center">
                  <Droplet className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Kualitas Terbaik</h3>
                <p className="text-gray-600">
                  Menggunakan bahan baku pilihan dan proses produksi yang higienis untuk menghasilkan minuman berkualitas tinggi.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Bahan Alami</h3>
                <p className="text-gray-600">
                  Menggunakan bahan-bahan alami pilihan tanpa pengawet berbahaya untuk kesehatan Anda.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Pelayanan Terpercaya</h3>
                <p className="text-gray-600">
                  Berpengalaman dalam melayani kebutuhan minuman untuk berbagai acara dan keperluan.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Pencapaian Kami</h2>
            <p className="text-xl opacity-90">Bukti komitmen kami terhadap kualitas dan kepuasan pelanggan</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-lg opacity-90">Pelanggan Puas</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">10+</div>
              <p className="text-lg opacity-90">Varian Produk</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">5+</div>
              <p className="text-lg opacity-90">Tahun Pengalaman</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">98%</div>
              <p className="text-lg opacity-90">Tingkat Kepuasan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gradient-to-br from-orange-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Produk Unggulan Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Berbagai pilihan minuman segar yang memenuhi kebutuhan dan selera Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-full h-48 bg-gradient-to-br from-orange-200 to-orange-300 rounded-lg mb-4 flex items-center justify-center">
                  <Droplet className="w-16 h-16 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Minuman Rasa Buah</h3>
                <p className="text-gray-600 mb-4">
                  Berbagai pilihan rasa buah segar yang menyegarkan dengan kandungan vitamin alami.
                </p>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  Lihat Detail
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-full h-48 bg-gradient-to-br from-green-200 to-green-300 rounded-lg mb-4 flex items-center justify-center">
                  <Leaf className="w-16 h-16 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Minuman Teh</h3>
                <p className="text-gray-600 mb-4">
                  Pilihan teh berkualitas dengan berbagai varian rasa yang nikmat dan menyegarkan.
                </p>
                <Button className="w-full bg-green-500 hover:bg-green-600">
                  Lihat Detail
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-full h-48 bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg mb-4 flex items-center justify-center">
                  <Droplet className="w-16 h-16 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Minuman Energy</h3>
                <p className="text-gray-600 mb-4">
                  Minuman penyegar dengan kandungan energi untuk meningkatkan stamina dan vitalitas.
                </p>
                <Button className="w-full bg-blue-500 hover:bg-blue-600">
                  Lihat Detail
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Hubungi <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">ADY YULIAWAN</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami siap melayani kebutuhan minuman Anda. Hubungi kami untuk informasi lebih lanjut.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Telepon</h3>
                      <p className="text-gray-600">0823-1204-4648</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Alamat</h3>
                      <p className="text-gray-600">
                        Dusun III No 265 RT 004 RW 003, Desa/Kelurahan Pusar, Kec. Baturaja Barat, Kab. Ogan Komering Ulu, Provinsi Sumatera Selatan, 32126
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">adyuliawan@email.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Kirim Pesan</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Nama Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Email Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Pesan Anda"
                    />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600">
                    Kirim Pesan
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                  <Droplet className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">ADY YULIAWAN</span>
              </div>
              <p className="text-gray-400">
                Produsen minuman ringan terpercaya dengan kualitas terbaik.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-orange-400 transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-orange-400 transition-colors">Tentang</a></li>
                <li><a href="#products" className="hover:text-orange-400 transition-colors">Produk</a></li>
                <li><a href="#contact" className="hover:text-orange-400 transition-colors">Kontak</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-orange-400 transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ADY YULIAWAN. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}