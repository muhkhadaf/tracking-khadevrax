import { Calendar, CheckCircle, AlertCircle, XCircle, Clock, Package } from 'lucide-react'
import { JobHistory as JobHistoryType, getStatusColor, JOB_STATUSES } from '@/lib/supabase-client'

interface JobHistoryProps {
  history: JobHistoryType[]
}

export default function JobHistory({ history }: JobHistoryProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
      case 'in_progress':
        return <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
      case 'on_hold':
        return <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
      case 'cancelled':
        return <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
      default:
        return <Package className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (history.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
          Riwayat Status
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-center py-8 text-sm sm:text-base">
          Belum ada riwayat status untuk pekerjaan ini.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-6 sm:mb-8">
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
        Riwayat Status
      </h3>
      
      <div className="space-y-4 sm:space-y-6">
        {history.map((item, index) => (
          <div key={item.id} className="relative">
            {/* Timeline line */}
            {index < history.length - 1 && (
              <div className="absolute left-4 sm:left-5 top-8 sm:top-10 w-0.5 h-8 sm:h-12 bg-gray-200 dark:bg-gray-600"></div>
            )}
            
            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0 mt-1">
                {getStatusIcon(item.status)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 mb-2">
                  <span className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(item.status)} w-fit`}>
                    {JOB_STATUSES[item.status]}
                  </span>
                  
                  <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{formatDate(item.created_at)}</span>
                  </div>
                </div>
                
                {item.notes && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
                    {item.notes}
                  </p>
                )}
                
                {item.estimated_completion_date && (
                  <div className="mt-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium">Estimasi selesai:</span>{' '}
                    {new Date(item.estimated_completion_date).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}