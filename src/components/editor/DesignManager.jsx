import { useState, useEffect } from 'react'
import { useEditor } from '../../hooks/useEditor'
import { useAuth } from '../../contexts/AuthContext'
import { designsService } from '../../services/supabaseService'
import { isSupabaseConfigured } from '../../lib/supabase'

function DesignManager() {
  const [isOpen, setIsOpen] = useState(false)
  const [designs, setDesigns] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { items, canvasBackground, loadCanvas, clearCanvas, stageSize } = useEditor()
  const { user, isAuthenticated } = useAuth()

  // Load designs from Supabase or localStorage
  useEffect(() => {
    if (isOpen) {
      loadDesigns()
    }
  }, [isOpen, isAuthenticated])

  const loadDesigns = async () => {
    setLoading(true)
    setError('')
    
    try {
      if (isSupabaseConfigured && isAuthenticated) {
        // Load from Supabase
        const data = await designsService.getUserDesigns()
        setDesigns(data)
      } else {
        // Load from localStorage
        const savedDesigns = JSON.parse(localStorage.getItem('matty_designs') || '[]')
        setDesigns(savedDesigns)
      }
    } catch (err) {
      console.error('Error loading designs:', err)
      setError(err.message || 'Failed to load designs')
      // Fallback to localStorage
      const savedDesigns = JSON.parse(localStorage.getItem('matty_designs') || '[]')
      setDesigns(savedDesigns)
    } finally {
      setLoading(false)
    }
  }

  const saveCurrentDesign = async () => {
    const designName = prompt('Enter design name:')
    if (!designName) return

    setLoading(true)
    setError('')

    try {
      if (isSupabaseConfigured && isAuthenticated) {
        // Save to Supabase
        const canvasData = {
          items,
          canvasBackground
        }

        const newDesign = await designsService.createDesign({
          title: designName,
          canvasData: canvasData,
          width: stageSize.width,
          height: stageSize.height
        })

        setDesigns([newDesign, ...designs])
        alert('Design saved successfully to cloud!')
      } else {
        // Save to localStorage
        const newDesign = {
          id: Date.now(),
          title: designName,
          name: designName, // Keep for backwards compatibility
          created_at: new Date().toISOString(),
          timestamp: new Date().toISOString(),
          thumbnail: null,
          canvas_data: {
            items,
            canvasBackground,
          },
          data: {
            items,
            canvasBackground,
          }
        }

        const updatedDesigns = [newDesign, ...designs]
        setDesigns(updatedDesigns)
        localStorage.setItem('matty_designs', JSON.stringify(updatedDesigns))
        alert('Design saved successfully to local storage!')
      }
    } catch (err) {
      console.error('Error saving design:', err)
      setError(err.message || 'Failed to save design')
      alert('Error saving design: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const loadDesign = (design) => {
    const designName = design.title || design.name
    const designData = design.canvas_data || design.data
    
    if (confirm(`Load design "${designName}"? Current work will be lost if not saved.`)) {
      loadCanvas(designData)
      setIsOpen(false)
    }
  }

  const deleteDesign = async (id) => {
    if (!confirm('Delete this design? This cannot be undone.')) return

    setLoading(true)
    setError('')

    try {
      if (isSupabaseConfigured && isAuthenticated) {
        // Delete from Supabase
        await designsService.deleteDesign(id)
        setDesigns(designs.filter((d) => d.id !== id))
        alert('Design deleted successfully!')
      } else {
        // Delete from localStorage
        const updatedDesigns = designs.filter((d) => d.id !== id)
        setDesigns(updatedDesigns)
        localStorage.setItem('matty_designs', JSON.stringify(updatedDesigns))
        alert('Design deleted successfully!')
      }
    } catch (err) {
      console.error('Error deleting design:', err)
      setError(err.message || 'Failed to delete design')
      alert('Error deleting design: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const createNewDesign = () => {
    if (confirm('Create new design? Current work will be lost if not saved.')) {
      clearCanvas()
      setIsOpen(false)
    }
  }

  const filteredDesigns = designs.filter((d) =>
    (d.title || d.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          onClick={saveCurrentDesign}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          {loading ? 'Saving...' : 'Save'}
          {isSupabaseConfigured && isAuthenticated && (
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded">☁️</span>
          )}
        </button>

        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 font-medium text-gray-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          My Designs ({designs.length})
        </button>

        <button
          onClick={createNewDesign}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">My Designs</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Search */}
              <input
                type="text"
                placeholder="Search designs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>

            {/* Designs List */}
                        {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-gray-500">Loading designs...</p>
                </div>
              ) : designs.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500 text-lg">No designs yet</p>
                  <p className="text-gray-400 text-sm mt-2">Create your first design and save it!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredDesigns.map((design) => (
                    <div
                      key={design.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      {/* Thumbnail placeholder */}
                      <div className="w-full h-32 bg-gray-100 rounded-md mb-3 flex items-center justify-center">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>

                      <h3 className="font-semibold text-gray-900 mb-1 truncate">
                        {design.title || design.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-3">
                        {new Date(design.created_at || design.timestamp || design.updated_at).toLocaleDateString()}{' '}
                        {new Date(design.created_at || design.timestamp || design.updated_at).toLocaleTimeString()}
                      </p>
                      <p className="text-xs text-gray-600 mb-3">
                        {(design.canvas_data?.items || design.data?.items || []).length} layers
                      </p>

                      <div className="flex gap-2">
                        <button
                          onClick={() => loadDesign(design)}
                          className="flex-1 px-3 py-2 bg-primary text-white rounded-md hover:bg-primary-dark text-sm font-medium"
                        >
                          Load
                        </button>
                        <button
                          onClick={() => deleteDesign(design.id)}
                          className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-medium"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default DesignManager
