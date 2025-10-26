import { Package, Calendar, User, DollarSign, CheckCircle, AlertCircle, XCircle, Clock } from 'lucide-react'
import { Job, getStatusColor, getPriorityColor, JOB_STATUSES, JOB_PRIORITIES } from '@/lib/supabase-client'

interface JobDetailsProps {
  job: Job
}

export default function JobDetails({ job }: JobDetailsProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-500" />
      case 'on_hold':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Package className="w-5 h-5 text-gray-500" />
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(amount)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-6 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4 sm:mb-6">
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {job.title}
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Package className="w-3 h-3 sm:w-4 sm:h-4" />
              ID: {job.tracking_id}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              Dibuat: {formatDate(job.created_at)}
            </span>
          </div>
        </div>
        <div className="flex flex-row sm:flex-col gap-2">
          <span className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(job.status)}`}>
            {getStatusIcon(job.status)}
            <span className="hidden sm:inline">{JOB_STATUSES[job.status as keyof typeof JOB_STATUSES]}</span>
            <span className="sm:hidden">{JOB_STATUSES[job.status as keyof typeof JOB_STATUSES].split(' ')[0]}</span>
          </span>
          <span className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getPriorityColor(job.priority)}`}>
            <span className="hidden sm:inline">{JOB_PRIORITIES[job.priority as keyof typeof JOB_PRIORITIES]}</span>
            <span className="sm:hidden">{JOB_PRIORITIES[job.priority as keyof typeof JOB_PRIORITIES].split(' ')[0]}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm sm:text-base">Deskripsi</h4>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
            {job.description}
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
            <div>
              <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 block">Klien</span>
              <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">{job.client_name}</p>
            </div>
          </div>

          {job.estimated_completion_date && (
            <div className="flex items-center gap-2 sm:gap-3">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
              <div>
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 block">Estimasi Selesai</span>
                <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">
                  {new Date(job.estimated_completion_date).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          )}

          {job.budget && (
            <div className="flex items-center gap-2 sm:gap-3">
              <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
              <div>
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 block">Budget</span>
                <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">
                  {formatCurrency(job.budget)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}