'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import {
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { testFn } from '~/lib/solana/anchor-helpers';

export default function SubmitMethod() {
  const { data: session } = useSession();
  useEffect(()=>{
    (async()=>{
      const idl = await testFn()
      
      console.log("idl", idl)
    })()
  },[])

  const [formData, setFormData] = useState({
    programId: '',
    methodName: '',
    methodIdentifier: '',
    description: '',
    category: '',
    projectName: '',
    projectUrl: '',
    githubUrl: '',
    tags: [] as string[],
    currentTag: '',
  })

  const addTag = () => {
    if (formData.currentTag && !formData.tags.includes(formData.currentTag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, formData.currentTag],
        currentTag: ''
      })
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/methods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert('Method submitted successfully!')
        // Reset form
        setFormData({
          programId: '',
          methodName: '',
          methodIdentifier: '',
          description: '',
          category: '',
          projectName: '',
          projectUrl: '',
          githubUrl: '',
          tags: [],
          currentTag: '',
        })
      } else {
        alert('Submission failed')
      }
    } catch (error) {
      console.error('Error submitting method:', error)
      alert('Submission failed')
    }
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to submit methods</h1>
          <p>Connect your wallet or sign in with email to contribute to the registry.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
                            <WalletModalProvider>
                          <div className="flex justify-between gap-2">
                            <WalletMultiButton
                              style={{
                                background: "rgb(37 99 235)",
                                color: "white",
                                padding: "8px 16px",
                                borderRadius: "0.375rem",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            />
                          </div>
                        </WalletModalProvider>
      <h1 className="text-3xl font-bold mb-6">Submit Solana Method</h1>
      
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        {/* Program ID */}
        <div>
          <label className="block text-sm font-medium mb-2">Program ID *</label>
          <input
            type="text"
            required
            value={formData.programId}
            onChange={(e) => setFormData({ ...formData, programId: e.target.value })}
            placeholder="e.g., TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-sm text-gray-600 mt-1">The Solana program address</p>
        </div>

        {/* Method Name */}
        <div>
          <label className="block text-sm font-medium mb-2">Human-readable Method Name *</label>
          <input
            type="text"
            required
            value={formData.methodName}
            onChange={(e) => setFormData({ ...formData, methodName: e.target.value })}
            placeholder="e.g., transfer_tokens"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Method Identifier */}
        <div>
          <label className="block text-sm font-medium mb-2">Method Identifier *</label>
          <input
            type="text"
            required
            value={formData.methodIdentifier}
            onChange={(e) => setFormData({ ...formData, methodIdentifier: e.target.value })}
            placeholder="e.g., transfer, instruction discriminator, or function name"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-sm text-gray-600 mt-1">
            The actual method name as it appears in the program (function name, instruction discriminator, etc.)
          </p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe what this method does..."
            rows={3}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">Category *</label>
          <select
            required
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select a category</option>
            <option value="token">Token</option>
            <option value="nft">NFT</option>
            <option value="defi">DeFi</option>
            <option value="governance">Governance</option>
            <option value="staking">Staking</option>
            <option value="lending">Lending</option>
            <option value="dex">DEX</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Project Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Project Name</label>
            <input
              type="text"
              value={formData.projectName}
              onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
              placeholder="e.g., Jupiter, Raydium"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Project URL</label>
            <input
              type="url"
              value={formData.projectUrl}
              onChange={(e) => setFormData({ ...formData, projectUrl: e.target.value })}
              placeholder="https://..."
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* GitHub URL */}
        <div>
          <label className="block text-sm font-medium mb-2">GitHub URL</label>
          <input
            type="url"
            value={formData.githubUrl}
            onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
            placeholder="https://github.com/..."
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium mb-2">Tags</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={formData.currentTag}
              onChange={(e) => setFormData({ ...formData, currentTag: e.target.value })}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addTag()
                }
              }}
              placeholder="Add a tag and press Enter"
              className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={addTag}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.tags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Submit Method
        </button>
      </form>
    </div>
  )
}