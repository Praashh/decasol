import Link from 'next/link'

async function getMethods() {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/methods`, {
    next: { revalidate: 60 }
  })
  
  if (!res.ok) {
    return []
  }
  
  return res.json()
}

export default async function BrowseMethods() {
  const methods = await getMethods()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Solana Method Registry</h1>
        <Link href="/submit" className="bg-blue-500 text-white px-6 py-2 rounded-lg">
          Submit Method
        </Link>
      </div>

      <div className="grid gap-6">
        {methods.map((method: any) => (
          <div key={method.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold text-blue-600">{method.methodName}</h3>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                {method.category}
              </span>
            </div>
            
            <p className="text-gray-600 mb-2">{method.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Program ID:</strong>
                <code className="ml-2 bg-gray-100 px-2 py-1 rounded break-all">
                  {method.programId}
                </code>
              </div>
              <div>
                <strong>Identifier:</strong>
                <code className="ml-2 bg-gray-100 px-2 py-1 rounded">
                  {method.methodIdentifier}
                </code>
              </div>
            </div>

            {method.tags.length > 0 && (
              <div className="mt-3">
                <div className="flex flex-wrap gap-1">
                  {method.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="inline-block bg-gray-100 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {method.projectName && (
              <div className="mt-3 text-sm text-gray-500">
                Project: {method.projectName}
              </div>
            )}
          </div>
        ))}
      </div>

      {methods.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No methods found in the registry yet.</p>
          <Link href="/submit" className="text-blue-500 hover:underline mt-2 inline-block">
            Be the first to submit a method!
          </Link>
        </div>
      )}
    </div>
  )
}