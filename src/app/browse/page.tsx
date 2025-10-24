'use client'
import { useState } from 'react'
import { api } from '~/trpc/react'


// TODO: use use-debounch for better filtering
export default function BrowseMethodPage() {
  const [filters, setFilters] = useState({
    status: "" as   "PENDING" | "APPROVED" | "REJECTED",
    programId: '',
    category: '',
  })

  const { data: submissions, isLoading } = api.methods.getAll.useQuery(filters)
  console.log("submmitions", submissions)
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Method Registry</h1>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value as "PENDING" | "APPROVED" | "REJECTED" })}
          className="p-2 border rounded"
        >
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
        
        <input
          type="text"
          placeholder="Filter by Program ID"
          value={filters.programId}
          onChange={(e) => setFilters({ ...filters, programId: e.target.value })}
          className="p-2 border rounded"
        />
        
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="p-2 border rounded"
        >
          <option value="">All Categories</option>
          <option value="token">Token</option>
          <option value="nft">NFT</option>
          <option value="defi">DeFi</option>
          <option value="governance">Governance</option>
        </select>
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid gap-4">
          {submissions?.map((submission) => (
            <div key={submission.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{submission.methodName}</h3>
                  <p className="text-sm text-gray-600">{submission.methodIdentifier}</p>
                  <p className="text-xs text-gray-500 break-all">{submission.programId}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  submission.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                  submission.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {submission.status}
                </span>
              </div>
              
              <p className="mt-2 text-sm">{submission.description}</p>
              
              <div className="mt-2 flex flex-wrap gap-1">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                  {submission.category}
                </span>
                {submission.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              {submission.projectName && (
                <div className="mt-2 text-xs text-gray-600">
                  Project: {submission.projectName}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}