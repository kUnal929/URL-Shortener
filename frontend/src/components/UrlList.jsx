function UrlList({ urls, onDelete, onCopy }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4">Your URLs</h2>
      
      {urls.length === 0 ? (
        <p className="text-gray-500">No URLs yet. Create your first one!</p>
      ) : (
        <div className="space-y-3">
          {urls.map((item) => (
            <div key={item.id} className="border rounded p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">Original:</p>
                  <p className="text-sm break-all mb-2">{item.targetURL}</p>
                  
                  <p className="text-sm text-gray-500 mb-1">Short URL:</p>
                  <div className="flex items-center gap-2">
                    <p className="text-blue-600 font-medium">
                      http://localhost:3000/api/url/code/{item.shortCode}
                    </p>
                    <button
                      onClick={() => onCopy(`http://localhost:3000/api/url/code/${item.shortCode}`)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => onDelete(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 ml-2"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UrlList
