'use client'

import { useState } from 'react'
import { Job, JobHistory } from '@/lib/supabase-client'
import { getJob } from '@/lib/tracking-client'
import Header from '@/components/Header'
import TrackingSearch from '@/components/TrackingSearch'
import JobDetails from '@/components/JobDetails'
import JobHistoryComponent from '@/components/JobHistory'
import TutorialSection from '@/components/TutorialSection'
import Footer from '@/components/Footer'
import NotFoundMessage from '@/components/NotFoundMessage'

export default function HomePage() {
  const [trackingId, setTrackingId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [job, setJob] = useState<Job | null>(null)
  const [jobHistory, setJobHistory] = useState<JobHistory[]>([])
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  const handleSearch = async (id: string) => {
    if (!id.trim()) {
      setError('Silakan masukkan ID tracking')
      return
    }

    setIsLoading(true)
    setError('')
    setJob(null)
    setJobHistory([])
    setNotFound(false)
    setTrackingId(id.trim())

    try {
      const jobData = await getJob(id.trim())
      if (jobData) {
        setJob(jobData)
        // History is already included in job data from tracking API
        setJobHistory(jobData.job_history || [])
      } else {
        setNotFound(true)
      }
    } catch (err) {
      setError('Terjadi kesalahan saat mencari data. Silakan coba lagi.')
      console.error('Error fetching job:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRetry = () => {
    setNotFound(false)
    setError('')
    setJob(null)
    setJobHistory([])
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <TrackingSearch 
          onSearch={handleSearch}
          isLoading={isLoading}
          error={error}
        />

        {notFound && (
          <NotFoundMessage 
            trackingId={trackingId}
            onRetry={handleRetry}
          />
        )}

        {job && (
          <div className="space-y-4 sm:space-y-6">
            <JobDetails job={job} />
            <JobHistoryComponent history={jobHistory} />
          </div>
        )}
      </main>

      <TutorialSection />
      <Footer />
    </div>
  )
}