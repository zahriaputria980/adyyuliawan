'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, FileText, ShoppingCart, Package, CreditCard, AlertCircle, CheckCircle, Users } from 'lucide-react';
import Link from 'next/link';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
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
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Syarat dan Ketentuan <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">ADY YULIAWAN</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Selamat datang di website ADY YULIAWAN. Dengan menggunakan website kami, Anda menyetujui syarat dan ketentuan berikut.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Penerimaan Syarat */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Penerimaan Syarat</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Dengan mengakses dan menggunakan website <strong className="text-gray-900">ADY YULIAWAN</strong>, Anda menyetujui:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Syarat dan ketentuan yang tercantum dalam dokumen ini</li>
                        <li>Kebijakan privasi kami</li>
                        <li>Semua peraturan perundang-undangan yang berlaku di Indonesia</li>
                      </ul>
                      <p>
                        Jika Anda tidak menyetujui syarat dan ketentuan ini, harap tidak menggunakan website kami.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Produk dan Layanan */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Produk dan Layanan</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        <strong className="text-gray-900">ADY YULIAWAN</strong> menyediakan:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Berbagai jenis minuman ringan berkualitas</li>
                        <li>Informasi produk yang akurat dan terupdate</li>
                        <li>Layanan pemesanan online</li>
                        <li>Pengiriman produk ke alamat pelanggan</li>
                        <li>Layanan pelanggan yang responsif</li>
                      </ul>
                      <p>
                        Kami berhak mengubah harga, spesifikasi produk, atau ketersediaan stok tanpa pemberitahuan sebelumnya.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Proses Pemesanan */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShoppingCart className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Proses Pemesanan</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Untuk melakukan pemesanan, Anda harus:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Memberikan informasi yang akurat dan lengkap</li>
                        <li>Memastikan alamat pengiriman benar</li>
                        <li>Memilih metode pembayaran yang tersedia</li>
                        <li>Mengkonfirmasi pesanan sebelum pembayaran</li>
                      </ul>
                      <p>
                        Setelah pemesanan dikonfirmasi, kami akan mengirimkan detail pesanan melalui email atau WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pembayaran */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Pembayaran</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Kami menerima metode pembayaran berikut:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Transfer bank (BCA, Mandiri, BNI, BRI)</li>
                        <li>E-wallet (OVO, GoPay, Dana, LinkAja)</li>
                        <li>Pembayaran tunai (COD)</li>
                        <li>Kartu kredit/debit</li>
                      </ul>
                      <p>
                        Semua transaksi pembayaran diproses secara aman dan enkripsi. Kami tidak menyimpan informasi kartu kredit Anda.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pengiriman */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Pengiriman</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Kebijakan pengiriman kami:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Pengiriman dalam radius 50km dari lokasi kami</li>
                        <li>Waktu pengiriman 1-3 hari kerja</li>
                        <li>Biaya pengiriman tergantung jarak dan jumlah pesanan</li>
                        <li>Pelanggan dapat memilih jadwal pengiriman</li>
                      </ul>
                      <p>
                        Kami tidak bertanggung jawab atas keterlambatan pengiriman yang disebabkan oleh faktor eksternal (cuaca, lalu lintas, dll).
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Kebijakan Pengembalian */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Kebijakan Pengembalian</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Pengembalian produk dapat dilakukan jika:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Produk rusak saat diterima</li>
                        <li>Produk kadaluwarsa</li>
                        <li>Produk tidak sesuai dengan pesanan</li>
                        <li>Kemasan produk bocor atau rusak</li>
                      </ul>
                      <p>
                        Pengembalian harus dilakukan maksimal 24 jam setelah produk diterima. Harap menyertakan bukti foto kerusakan produk.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hak Cipta dan Merek */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Hak Cipta dan Merek</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        Semua konten di website <strong className="text-gray-900">ADY YULIAWAN</strong> dilindungi oleh:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Hak cipta (copyright)</li>
                        <li>Hak merek dagang (trademark)</li>
                        <li>Hak kekayaan intelektual lainnya</li>
                      </ul>
                      <p>
                        Dilarang menyalin, mendistribusikan, atau menggunakan konten website kami tanpa izin tertulis dari ADY YULIAWAN.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Batasan Tanggung Jawab */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">Batasan Tanggung Jawab</h2>
                    <div className="space-y-3 text-gray-600">
                      <p>
                        <strong className="text-gray-900">ADY YULIAWAN</strong> tidak bertanggung jawab atas:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Kerugian langsung atau tidak langsung dari penggunaan website</li>
                        <li>Keterlambatan pengiriman yang disebabkan faktor eksternal</li>
                        <li>Kesalahan informasi yang disebabkan oleh pihak ketiga</li>
                        <li>Gangguan teknis atau maintenance website</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Kontak */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-50 to-green-50">
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-900">Pertanyaan tentang Syarat dan Ketentuan?</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Jika Anda memiliki pertanyaan tentang syarat dan ketentuan kami, silakan hubungi kami:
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
            <p className="mt-2">Syarat dan Ketentuan ini terakhir diperbarui pada {new Date().toLocaleDateString('id-ID')}</p>
          </div>
        </div>
      </main>
    </div>
  );
}