'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, FileText } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                ADY YULIAWAN
              </span>
            </Link>
            
            <Link href="/">
              <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-green-500 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Kebijakan Privasi <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">ADY YULIAWAN</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Pengumpulan Data */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Pengumpulan Data Pribadi</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        <strong className="text-gray-900">ADY YULIAWAN</strong> mengumpulkan data pribadi Anda untuk tujuan berikut:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Memproses pesanan dan pengiriman produk</li>
                        <li>Memberikan layanan pelanggan yang lebih baik</li>
                        <li>Mengirim informasi tentang produk dan promosi</li>
                        <li>Memperbaiki pengalaman pengguna di website kami</li>
                        <li>Memenuhi persyaratan hukum dan peraturan</li>
                      </ul>
                      <p>
                        Data yang kami kumpulkan meliputi: nama, alamat email, nomor telepon, alamat pengiriman, dan informasi pembayaran.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Penggunaan Data */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Penggunaan Data</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Kami menggunakan data pribadi Anda untuk:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Memproses dan mengkonfirmasi pesanan Anda</li>
                        <li>Mengirim produk ke alamat yang ditentukan</li>
                        <li>Memberikan informasi status pengiriman</li>
                        <li>Merespons pertanyaan dan keluhan pelanggan</li>
                        <li>Mengirim newsletter dan informasi promosi (dengan persetujuan Anda)</li>
                        <li>Menganalisis penggunaan website untuk peningkatan layanan</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Perlindungan Data */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Keamanan Data</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        <strong className="text-gray-900">ADY YULIAWAN</strong> melindungi data pribadi Anda dengan:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Enkripsi data selama transmisi dan penyimpanan</li>
                        <li>Akses terbatas kepada data pribadi Anda</li>
                        <li>Sistem keamanan yang terupdate secara berkala</li>
                        <li>Monitoring keamanan 24/7</li>
                        <li>Kebijakan kerahasiaan untuk semua karyawan</li>
                      </ul>
                      <p>
                        Kami tidak akan menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga tanpa persetujuan Anda, kecuali diwajibkan oleh hukum.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hak Pengguna */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Hak Anda sebagai Pengguna</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Sebagai pengguna, Anda memiliki hak untuk:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Mengakses data pribadi yang kami simpan tentang Anda</li>
                        <li>Memperbaiki data yang tidak akurat</li>
                        <li>Menghapus data pribadi Anda (dengan beberapa pengecualian)</li>
                        <li>Menolak pemasaran langsung dari kami</li>
                        <li>Meminta salinan data pribadi Anda</li>
                        <li>Membatasi pemrosesan data pribadi Anda</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Kebijakan Cookies</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Website kami menggunakan cookies untuk:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Menyimpan preferensi pengguna</li>
                        <li>Menganalisis traffic website</li>
                        <li>Mempersonalisasi pengalaman browsing</li>
                        <li>Menyimpan item di keranjang belanja</li>
                      </ul>
                      <p>
                        Anda dapat mengatur preferensi cookies melalui pengaturan browser Anda.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Kontak */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-50 to-green-50">
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-900">Pertanyaan tentang Privasi?</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Jika Anda memiliki pertanyaan tentang kebijakan privasi kami atau ingin melaksanakan hak Anda sebagai pengguna, silakan hubungi kami:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">Email:</span>
                      <span className="text-orange-600">adyuliawan@email.com</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">Telepon:</span>
                      <span className="text-orange-600">0823-1204-4648</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Link href="/">
                      <Button className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600">
                        Kembali ke Beranda
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-500">
            <p>&copy; 2024 ADY YULIAWAN. All rights reserved.</p>
            <p className="mt-2">Kebijakan Privasi ini terakhir diperbarui pada {new Date().toLocaleDateString('id-ID')}</p>
          </div>
        </div>
      </main>
    </div>
  );
}