import { useState } from 'react'

function HelpPanel() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 w-12 h-12 bg-primary text-white rounded-full shadow-lg hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary flex items-center justify-center"
        title="Keyboard Shortcuts"
      >
        <span className="text-xl font-bold">?</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Keyboard Shortcuts</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Delete Shape</span>
                <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded">
                  Delete / Backspace
                </kbd>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Duplicate Shape</span>
                <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded">
                  Ctrl + D / ⌘ + D
                </kbd>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Copy Shape</span>
                <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded">
                  Ctrl + C / ⌘ + C
                </kbd>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Paste Shape</span>
                <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded">
                  Ctrl + V / ⌘ + V
                </kbd>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Deselect</span>
                <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded">
                  Esc
                </kbd>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Edit Text</span>
                <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded">
                  Double-click
                </kbd>
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> Click and drag shapes to move them. Use the transformer handles to resize and rotate. Double-click text to edit directly on canvas!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default HelpPanel
