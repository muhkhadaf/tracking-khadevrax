import { Search, Package, Clock, CheckCircle } from 'lucide-react'

export default function TutorialSection() {
  const steps = [
    {
      icon: <Search className="w-8 h-8 text-white" />,
      title: "Masukkan ID Tracking",
      description: "Masukkan ID tracking yang telah diberikan oleh tim kami",
      gradient: "from-orange-400 to-yellow-500",
      number: "1"
    },
    {
      icon: <Package className="w-8 h-8 text-white" />,
      title: "Lihat Detail Pekerjaan", 
      description: "Informasi lengkap tentang pekerjaan Anda akan ditampilkan",
      gradient: "from-purple-500 to-pink-500",
      number: "2"
    },
    {
      icon: <Clock className="w-8 h-8 text-white" />,
      title: "Pantau Progress",
      description: "Lihat riwayat status dan estimasi waktu penyelesaian",
      gradient: "from-cyan-400 to-blue-500",
      number: "3"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-white" />,
      title: "Terima Notifikasi",
      description: "Dapatkan update terbaru tentang progress pekerjaan Anda",
      gradient: "from-blue-600 to-indigo-700",
      number: "4"
    }
  ]

  const tips = [
    "ID tracking biasanya terdiri dari 8-12 karakter alfanumerik",
    "Simpan ID tracking Anda di tempat yang aman",
    "Hubungi kami jika mengalami kesulitan dalam tracking",
    "Status akan diperbarui secara real-time oleh tim kami"
  ]

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 sm:p-8 mb-6 sm:mb-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Cara Menggunakan Sistem Tracking
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
          Ikuti langkah-langkah sederhana berikut untuk melacak progress pekerjaan Anda
        </p>
      </div>

      {/* Arrow-connected design */}
      <div className="mb-8">
        {/* Desktop view - horizontal arrows */}
        <div className="hidden lg:flex items-center justify-center overflow-x-auto">
          <div className="flex items-center">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                {/* Arrow-shaped card */}
                <div className="relative">
                  <div 
                    className={`
                      bg-gradient-to-r ${step.gradient} 
                      text-white p-6 xl:p-8 
                      min-w-[280px] xl:min-w-[300px] h-28 xl:h-32
                      flex items-center
                      relative
                      ${index === 0 ? 'rounded-l-lg' : ''}
                      ${index === steps.length - 1 ? 'rounded-r-lg' : ''}
                    `}
                    style={{
                      clipPath: index === steps.length - 1 
                        ? 'polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)'
                        : index === 0
                        ? 'polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)'
                        : 'polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)'
                    }}
                  >
                    {/* Content */}
                    <div className="flex items-center gap-4 w-full px-4">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        {step.icon}
                      </div>
                      
                      {/* Text content */}
                      <div className="flex-1 pr-4">
                        <h3 className="font-bold text-lg xl:text-xl mb-1">
                          {step.title}
                        </h3>
                        <p className="text-sm xl:text-base text-white/90 leading-tight">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet view - vertical cards */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div 
                className={`
                  bg-gradient-to-r ${step.gradient} 
                  text-white p-4 sm:p-6
                  rounded-lg
                  flex items-center
                  relative
                  mx-2
                `}
              >
                {/* Content */}
                <div className="flex items-center gap-4 w-full">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    {step.icon}
                  </div>
                  
                  {/* Text content */}
                  <div className="flex-1">
                    <h3 className="font-bold text-base sm:text-lg mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/90 leading-tight">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Arrow indicator for mobile */}
              {index < steps.length - 1 && (
                <div className="flex justify-center py-2">
                  <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-gray-400"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-base sm:text-lg">
          💡 Tips Berguna
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {tips.map((tip, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}