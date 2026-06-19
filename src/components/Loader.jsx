import React from 'react'

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-gray-100 dark:border-gray-800" />
          <div className="absolute inset-0 rounded-full border-4 border-t-green-primary border-r-yellow-accent border-b-transparent border-l-transparent spin-ring" />
        </div>
        <div className="text-2xl font-bold text-green-primary">
          IQRA<span className="text-yellow-accent">.</span>
        </div>
        <p className="text-text-muted text-sm mt-1 font-medium">Loading portfolio...</p>
      </div>
    </div>
  )
}
