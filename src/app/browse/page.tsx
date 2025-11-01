'use client'
import { useState } from 'react'
import { api } from '~/trpc/react'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import { Skeleton } from '~/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import { Search, Filter, CheckCircle2, XCircle, Clock } from 'lucide-react'
import { Input } from '~/components/ui/input'
import { Navbar } from '~/components/landing/navbar'

// TODO: use use-debounch for better filtering
export default function BrowseMethodPage() {
  const [filters, setFilters] = useState({
    status: "PENDING" as "PENDING" | "APPROVED" | "REJECTED",
    programId: '',
    category: '',
  })

  const { data: submissions, isLoading } = api.methods.getAll.useQuery(filters)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle2 className="size-4" />
      case 'REJECTED':
        return <XCircle className="size-4" />
      default:
        return <Clock className="size-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      case 'REJECTED':
        return 'bg-red-500/10 text-red-400 border-red-500/20'
      default:
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-4 max-w-7xl">
        <Navbar />
        {/* Header */}
        <div className="my-8 px-4">
          <h1 className="text-3xl md:text-4xl font-[family-name:var(--font-cooper)] text-foreground mb-2">
            Method Registry
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Browse and explore registered Solana program methods
          </p>
        </div>

        {/* Filters Section */}
        <div className="mb-8 border rounded-lg p-4 border-dashed shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="size-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Status Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Status</label>
              <Select
                value={filters.status}
                onValueChange={(value) => setFilters({ ...filters, status: value as "PENDING" | "APPROVED" | "REJECTED" })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="PENDING" />
                </SelectTrigger>
                <SelectContent>
                  {/* <SelectItem value="ALL">All Status</SelectItem> */}
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="APPROVED">Approved</SelectItem>
                  <SelectItem value="REJECTED">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Program ID Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Program ID</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by Program ID"
                  value={filters.programId}
                  onChange={(e) => setFilters({ ...filters, programId: e.target.value })}
                  className='bg-background pl-9'
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Category</label>
              <Select
                value={filters.category}
                onValueChange={(value) => setFilters({ ...filters, category: value })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="token">Token</SelectItem>
                  <SelectItem value="nft">NFT</SelectItem>
                  <SelectItem value="defi">DeFi</SelectItem>
                  <SelectItem value="governance">Governance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-4">
          {isLoading ? (
            // Skeleton Loading
            <>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-3 flex-1">
                      <Skeleton className="h-6 w-1/3" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-3 w-2/3" />
                    </div>
                    <Skeleton className="h-6 w-20" />
                  </div>
                  <Skeleton className="h-16 w-full mb-4" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                </div>
              ))}
            </>
          ) : submissions && submissions.length > 0 ? (
            // Method Cards
            submissions.map((submission) => (
              <div
                key={submission.id}
                className="bg-card border border-border rounded-lg pt-4 shadow-sm hover:shadow-md hover:border-accent/50 transition-all duration-200 group"
              >
                <div className="flex px-4 md:flex-row flex-col-reverse gap-4 justify-between w-full items-start mb-4">
                  <div className="flex-1 w-full">
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {submission.methodName}
                    </h3>
                    <div className='flex flex-wrap w-full gap-2'>
                      <p className="text-sm font-mono text-muted-foreground bg-accent/80 px-2 py-1 rounded inline-block">
                        {submission.methodIdentifier}
                      </p>
                      <p className="text-sm text-muted-foreground break-all w-fit font-mono bg-accent/80 px-2 py-1 rounded">
                        {submission.programId}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`flex items-center gap-1.5 ${getStatusColor(submission.status)}`}
                  >
                    {getStatusIcon(submission.status)}
                    {submission.status}
                  </Badge>
                </div>

                <p className="text-sm text-foreground/80 mb-4 px-4 leading-relaxed">
                  {submission.description}
                </p>

                <div className="flex flex-wrap px-4 gap-2 mb-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    {submission.category}
                  </Badge>
                  {submission.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="bg-muted/50 text-muted-foreground border-border">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {submission.projectName && (
                  <div className="pt-3 p-4 bg-muted rounded-b-md border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Project:</span> {submission.projectName}
                    </p>
                  </div>
                )}
              </div>
            ))
          ) : (
            // Empty State
            <div className="bg-card border border-border rounded-lg p-12 text-center shadow-sm">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="size-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No methods found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or check back later for new submissions.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        {!isLoading && submissions && submissions.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{submissions.length}</span> method{submissions.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}