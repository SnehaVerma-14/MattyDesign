import { useEditor } from '../../hooks/useEditor'

function Toolbar() {
  const { addShape, canvasBackground, setCanvasBackground } = useEditor()

  const handleAddShape = (type) => {
    // Add shape at center
    const position = { x: 400, y: 300 }
    addShape(type, position)
  }

  const ToolButton = ({ onClick, title, icon, gradient }) => (
    <button
      onClick={onClick}
      className={`group w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl hover:scale-110 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 relative overflow-hidden ${gradient}`}
      title={title}
    >
      <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      {icon}
    </button>
  )

  return (
    <>
      <ToolButton
        onClick={() => handleAddShape('text')}
        title="Add Text (T)"
        gradient="bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
        icon={
          <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
        }
      />

      <ToolButton
        onClick={() => handleAddShape('rectangle')}
        title="Add Rectangle (R)"
        gradient="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
        icon={
          <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="4" y="6" width="16" height="12" strokeWidth={2.5} rx="2" />
          </svg>
        }
      />

      <ToolButton
        onClick={() => handleAddShape('circle')}
        title="Add Circle (C)"
        gradient="bg-gradient-to-br from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700"
        icon={
          <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" strokeWidth={2.5} />
          </svg>
        }
      />

      <ToolButton
        onClick={() => handleAddShape('star')}
        title="Add Star (S)"
        gradient="bg-gradient-to-br from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700"
        icon={
          <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        }
      />

      <ToolButton
        onClick={() => handleAddShape('line')}
        title="Add Line (L)"
        gradient="bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
        icon={
          <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <line x1="4" y1="20" x2="20" y2="4" strokeWidth={2.5} />
          </svg>
        }
      />

      <div className="w-12 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent my-3" />

      <div className="flex flex-col items-center gap-2">
        <label className="text-xs font-semibold text-purple-600">Canvas</label>
        <div className="relative group">
          <input
            type="color"
            value={canvasBackground}
            onChange={(e) => setCanvasBackground(e.target.value)}
            className="w-12 h-12 rounded-xl cursor-pointer border-3 border-white shadow-lg hover:scale-110 transition-transform duration-300"
            title="Canvas Background"
          />
          <div className="absolute inset-0 rounded-xl ring-2 ring-purple-400 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        </div>
      </div>
    </>
  )
}

export default Toolbar

