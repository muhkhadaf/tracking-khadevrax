import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Job {
  id: string
  tracking_id: string
  title: string
  description?: string
  client_name: string
  client_email?: string
  client_phone?: string
  status: 'pending' | 'in_progress' | 'waiting_client_confirmation' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  estimated_completion_date?: string
  actual_completion_date?: string
  budget?: number
  notes?: string
  created_by?: string
  created_at: string
  updated_at: string
  job_history?: JobHistory[]
}

export interface JobHistory {
  id: string
  job_id: string
  status: 'pending' | 'in_progress' | 'waiting_client_confirmation' | 'completed' | 'cancelled'
  estimated_completion_date?: string
  notes?: string
  status_note?: string
  changed_by?: string
  created_at: string
}

export const JOB_STATUSES = {
  pending: 'Menunggu',
  in_progress: 'Sedang Dikerjakan',
  waiting_client_confirmation: 'Menunggu Konfirmasi Klien',
  completed: 'Selesai',
  cancelled: 'Dibatalkan'
} as const

export const JOB_PRIORITIES = {
  low: 'Rendah',
  medium: 'Sedang',
  high: 'Tinggi',
  urgent: 'Mendesak'
} as const

export function getStatusColor(status: Job['status']) {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'in_progress':
      return 'bg-blue-100 text-blue-800'
    case 'waiting_client_confirmation':
      return 'bg-purple-100 text-purple-800'
    case 'completed':
      return 'bg-green-100 text-green-800'
    case 'cancelled':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function getPriorityColor(priority: Job['priority']) {
  switch (priority) {
    case 'low':
      return 'bg-gray-100 text-gray-800'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'high':
      return 'bg-orange-100 text-orange-800'
    case 'urgent':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}