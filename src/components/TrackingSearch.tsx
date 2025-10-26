import { useState } from 'react'
import { Search, AlertCircle } from 'lucide-react'

interface TrackingSearchProps {
  onSearch: (trackingId: string) => Promise<void>
  isLoading: boolean
  error: string
}

export default function TrackingSearch({ onSearch, isLoading, error }: TrackingSearchProps) {
  const [trackingId, setTrackingId] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!trackingId.trim()) {
      return
    }

    await onSearch(trackingId.trim())
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-6 sm:mb-8">
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Lacak Status Pekerjaan Anda
        </h2>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Masukkan ID tracking untuk melihat status terkini pekerjaan Anda
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
              placeholder="Masukkan ID Tracking (contoh: JOB001)"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !trackingId.trim()}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            {isLoading ? (
              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
            {isLoading ? 'Mencari...' : 'Cari'}
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-4 p-3 sm:p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400 text-sm sm:text-base">
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        </div>
      )}
    </div>
  )
}