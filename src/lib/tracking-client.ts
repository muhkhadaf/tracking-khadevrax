import { Job, JobHistory } from './supabase-client'

// Get job by tracking ID using public API
export async function getJob(trackingId: string): Promise<Job | null> {
  try {
    const response = await fetch(`/api/tracking/${trackingId.toUpperCase()}`)
    const result = await response.json()
    
    if (result.success && result.data) {
      return result.data
    }
    
    return null
  } catch (error) {
    console.error('Error fetching job:', error)
    return null
  }
}

// Get job history from the job data (already included in tracking API)
export async function getJobHistory(jobId: string): Promise<JobHistory[]> {
  // History is already included in the job data from tracking API
  // This function is kept for compatibility but returns empty array
  // since history is now part of the job object
  return []
}