import { useState, useEffect } from 'react'
import { useEditor } from '../hooks/useEditor'
import CanvasStage from '../components/editor/CanvasStage'
import Toolbar from '../components/editor/Toolbar'
import PropertiesPanel from '../components/editor/PropertiesPanel'
import HelpPanel from '../components/editor/HelpPanel'
import ImageUpload from '../components/editor/ImageUpload'
import DesignManager from '../components/editor/DesignManager'
import ProfileMenu from '../components/editor/ProfileMenu'
import AuthBanner from '../components/common/AuthBanner'

function Editor() {
  const { 
    items, 
    selectedItem,
    deleteShape, 
    duplicateShape, 
    copyShape, 
    pasteShape,
    clearSelection,
  } = useEditor()
  const [title, setTitle] = useState('Untitled Design')
  const [showMobileToolbar, setShowMobileToolbar] = useState(false)
  const [showMobileProperties, setShowMobileProperties] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Delete with Delete or Backspace
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedItem) {
        e.preventDefault()
        deleteShape(selectedItem.id)
      }
      // Duplicate with Ctrl/Cmd + D
      if ((e.ctrlKey || e.metaKey) && e.key === 'd' && selectedItem) {
        e.preventDefault()
        duplicateShape(selectedItem.id)
      }
      // Copy with Ctrl/Cmd + C
      if ((e.ctrlKey || e.metaKey) && e.key === 'c' && selectedItem) {
        e.preventDefault()
        copyShape()
      }
      // Paste with Ctrl/Cmd + V
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault()
        pasteShape()
      }
      // Deselect with Escape
      if (e.key === 'Escape') {
        clearSelection()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedItem, deleteShape, duplicateShape, copyShape, pasteShape, clearSelection])

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Auth Warning Banner */}
      <AuthBanner />
      
      {/* Header with Glass Effect - Responsive */}
      <header className="bg-white/80 backdrop-blur-xl shadow-lg border-b border-white/20 px-3 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Section - Logo & Title */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-1 min-w-0">
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300">
                <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Matty</h1>
            </div>
            <span className="text-gray-300 hidden lg:block">|</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="hidden lg:block text-lg font-semibold bg-white/50 border-0 focus:ring-2 focus:ring-purple-500 focus:bg-white rounded-lg px-4 py-2 max-w-xs transition-all duration-200 placeholder-gray-400"
              placeholder="✨ Design title"
            />
          </div>

          {/* Right Section - Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <ImageUpload />
            <DesignManager />
            
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg shadow-sm border border-purple-200/50">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
              <span className="text-sm font-bold text-purple-700">
                {items.length} <span className="font-normal text-purple-600">{items.length === 1 ? 'layer' : 'layers'}</span>
              </span>
            </div>
            
            <button
              onClick={() => {
                const stage = document.querySelector('canvas')
                if (stage) {
                  const dataURL = stage.toDataURL()
                  const link = document.createElement('a')
                  link.download = `${title || 'design'}.png`
                  link.href = dataURL
                  link.click()
                }
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export
            </button>

            <ProfileMenu />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {showMobileMenu && (
          <div className="md:hidden mt-3 p-3 bg-white/90 backdrop-blur-xl rounded-xl shadow-lg border border-purple-200/50 space-y-2 animate-fade-in">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-base font-semibold bg-white/50 border-2 border-purple-200 focus:ring-2 focus:ring-purple-500 focus:bg-white rounded-lg px-3 py-2 transition-all duration-200"
              placeholder="✨ Design title"
            />
            <div className="flex gap-2">
              <ImageUpload />
              <DesignManager />
              <ProfileMenu />
            </div>
            <button
              onClick={() => {
                const stage = document.querySelector('canvas')
                if (stage) {
                  const dataURL = stage.toDataURL()
                  const link = document.createElement('a')
                  link.download = `${title || 'design'}.png`
                  link.href = dataURL
                  link.click()
                }
                setShowMobileMenu(false)
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Design
            </button>
          </div>
        )}
      </header>

      {/* Editor Layout - Responsive */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Toolbar */}
        <aside className="hidden lg:flex w-20 bg-white/80 backdrop-blur-xl border-r border-white/20 shadow-lg flex-col items-center py-6 space-y-2 overflow-y-auto">
          <Toolbar />
        </aside>

        {/* Canvas Area with Pattern Background */}
        <main className="flex-1 overflow-auto p-2 sm:p-4 md:p-8 flex items-center justify-center relative">
          {/* Decorative Background Pattern */}
          <div className="absolute inset-0 opacity-20 sm:opacity-30" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Canvas Container with 3D Effect */}
          <div className="relative bg-white rounded-lg sm:rounded-2xl shadow-xl sm:shadow-2xl ring-1 ring-black/5 transform hover:scale-[1.01] transition-transform duration-300 max-w-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg sm:rounded-2xl blur opacity-20"></div>
            <div className="relative overflow-hidden rounded-lg sm:rounded-2xl">
              <CanvasStage />
            </div>
          </div>
        </main>

        {/* Desktop Properties Panel */}
        <aside className="hidden xl:block w-72 bg-white/80 backdrop-blur-xl border-l border-white/20 shadow-lg p-6 overflow-y-auto">
          <PropertiesPanel />
        </aside>

        {/* Mobile Floating Action Buttons */}
        <div className="lg:hidden fixed bottom-4 left-4 right-4 flex justify-between items-end gap-2 z-50 pointer-events-none">
          {/* Toolbar Button */}
          <button
            onClick={() => setShowMobileToolbar(!showMobileToolbar)}
            className="pointer-events-auto w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>

          {/* Properties Button (only show when item selected) */}
          {selectedItem && (
            <button
              onClick={() => setShowMobileProperties(!showMobileProperties)}
              className="xl:hidden pointer-events-auto w-14 h-14 bg-gradient-to-br from-pink-600 to-orange-600 text-white rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>
          )}
        </div>

        {/* Mobile Toolbar Drawer */}
        {showMobileToolbar && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setShowMobileToolbar(false)}
          >
            <div 
              className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl rounded-t-3xl shadow-2xl p-6 animate-slide-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Tools</h3>
                <button
                  onClick={() => setShowMobileToolbar(false)}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                <Toolbar />
              </div>
            </div>
          </div>
        )}

        {/* Mobile Properties Drawer */}
        {showMobileProperties && selectedItem && (
          <div 
            className="xl:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setShowMobileProperties(false)}
          >
            <div 
              className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl rounded-t-3xl shadow-2xl p-6 max-h-[70vh] overflow-y-auto animate-slide-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Properties</h3>
                <button
                  onClick={() => setShowMobileProperties(false)}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <PropertiesPanel />
            </div>
          </div>
        )}
      </div>

      {/* Help Panel */}
      <HelpPanel />
    </div>
  )
}

export default Editor
