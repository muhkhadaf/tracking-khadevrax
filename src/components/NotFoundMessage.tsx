import { Search, FileX, HelpCircle, ArrowRight } from 'lucide-react'

interface NotFoundMessageProps {
  trackingId: string
  onRetry: () => void
}

export default function NotFoundMessage({ trackingId, onRetry }: NotFoundMessageProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8 text-center">
      {/* Icon */}
      <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center mb-4 sm:mb-6">
        <FileX className="w-8 h-8 sm:w-10 sm:h-10 text-orange-600 dark:text-orange-400" />
      </div>

      {/* Main Message */}
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
        Oops! ID Tracking Tidak Ditemukan
      </h3>
      
      <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
        ID tracking <span className="font-semibold text-orange-600 dark:text-orange-400">"{trackingId}"</span> tidak ada dalam sistem kami.
      </p>

      {/* Suggestions */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 sm:p-5 mb-6 text-left">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2 text-sm sm:text-base">
              Beberapa hal yang bisa Anda coba:
            </h4>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3 h-3 mt-1 flex-shrink-0" />
                <span>Periksa kembali ID tracking yang Anda masukkan</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3 h-3 mt-1 flex-shrink-0" />
                <span>Pastikan tidak ada spasi atau karakter tambahan</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3 h-3 mt-1 flex-shrink-0" />
                <span>ID tracking biasanya berformat: JOB001, PRJ123, atau TRK456</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3 h-3 mt-1 flex-shrink-0" />
                <span>Hubungi kami jika Anda yakin ID tracking sudah benar</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
        >
          <Search className="w-4 h-4" />
          Coba Lagi
        </button>
        
        <a
          href="https://wa.me/6285155260322?text=Halo,%20saya%20mengalami%20masalah%20dengan%20ID%20tracking%20saya"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
          Hubungi Kami
        </a>
      </div>

      {/* Additional Help */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          💡 <strong>Tips:</strong> ID tracking biasanya diberikan saat Anda pertama kali memesan layanan kami. 
          Cek email konfirmasi atau pesan WhatsApp dari kami.
        </p>
      </div>
    </div>
  )
}