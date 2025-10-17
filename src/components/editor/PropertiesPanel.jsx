import { useEditor } from '../../hooks/useEditor'

function PropertiesPanel() {
  const { 
    selectedItem, 
    updateShape, 
    deleteShape, 
    duplicateShape,
    copyShape,
    pasteShape,
    bringToFront,
    sendToBack,
    flipHorizontal,
    flipVertical,
    alignLeft,
    alignCenter,
    alignRight,
    clipboard,
  } = useEditor()

  if (!selectedItem) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6">
        <div className="w-24 h-24 mb-6 rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center animate-pulse-glow">
          <svg className="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
        </div>
        <p className="text-sm text-center text-gray-600 font-medium mb-4">
          ✨ Select an object to edit properties
        </p>
        {clipboard && (
          <button
            onClick={pasteShape}
            className="w-full px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            📋 Paste
          </button>
        )}
      </div>
    )
  }

  const handleChange = (field, value) => {
    updateShape(selectedItem.id, { [field]: value })
  }

  const handleDelete = () => {
    if (confirm('Delete this shape?')) {
      deleteShape(selectedItem.id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-purple-100">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </div>
        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Properties</h3>
      </div>

      {/* Position */}
      <div className="space-y-3 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-100">
        <label className="flex items-center gap-2 text-sm font-semibold text-purple-900">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Position
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-purple-600 mb-1 block">X</label>
            <input
              type="number"
              value={Math.round(selectedItem.x)}
              onChange={(e) => handleChange('x', parseFloat(e.target.value))}
              className="w-full px-3 py-2 text-sm bg-white border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 font-medium"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-purple-600 mb-1 block">Y</label>
            <input
              type="number"
              value={Math.round(selectedItem.y)}
              onChange={(e) => handleChange('y', parseFloat(e.target.value))}
              className="w-full px-3 py-2 text-sm bg-white border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Size (Rectangle) */}
      {selectedItem.type === 'rect' && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Size</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-500">Width</label>
              <input
                type="number"
                value={Math.round(selectedItem.width)}
                onChange={(e) => handleChange('width', parseFloat(e.target.value))}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">Height</label>
              <input
                type="number"
                value={Math.round(selectedItem.height)}
                onChange={(e) => handleChange('height', parseFloat(e.target.value))}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
        </div>
      )}

      {/* Radius (Circle) */}
      {selectedItem.type === 'circle' && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Radius</label>
          <input
            type="number"
            value={Math.round(selectedItem.radius)}
            onChange={(e) => handleChange('radius', parseFloat(e.target.value))}
            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
          />
        </div>
      )}

      {/* Text Properties */}
      {selectedItem.type === 'text' && (
        <>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Text</label>
            <textarea
              value={selectedItem.text}
              onChange={(e) => handleChange('text', e.target.value)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
              rows={3}
              placeholder="Enter text..."
            />
            <p className="text-xs text-gray-500 italic">
              💡 Tip: Double-click text on canvas to edit directly
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Font Size</label>
            <input
              type="number"
              min="8"
              max="200"
              value={selectedItem.fontSize}
              onChange={(e) => handleChange('fontSize', parseFloat(e.target.value))}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Font Family</label>
            <select
              value={selectedItem.fontFamily}
              onChange={(e) => handleChange('fontFamily', e.target.value)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            >
              <option value="Arial">Arial</option>
              <option value="Helvetica">Helvetica</option>
              <option value="Times New Roman">Times New Roman</option>
              <option value="Courier New">Courier New</option>
              <option value="Georgia">Georgia</option>
              <option value="Verdana">Verdana</option>
              <option value="Comic Sans MS">Comic Sans MS</option>
              <option value="Impact">Impact</option>
              <option value="Trebuchet MS">Trebuchet MS</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Font Weight</label>
            <select
              value={selectedItem.fontStyle || 'normal'}
              onChange={(e) => handleChange('fontStyle', e.target.value)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            >
              <option value="normal">Normal</option>
              <option value="bold">Bold</option>
              <option value="italic">Italic</option>
              <option value="bold italic">Bold Italic</option>
            </select>
          </div>
        </>
      )}

      {/* Color */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Color</label>
        <input
          type="color"
          value={selectedItem.fill}
          onChange={(e) => handleChange('fill', e.target.value)}
          className="w-full h-10 rounded cursor-pointer border border-gray-300"
        />
      </div>

      {/* Star Properties */}
      {selectedItem.type === 'star' && (
        <>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Points</label>
            <input
              type="number"
              min="3"
              max="20"
              value={selectedItem.numPoints}
              onChange={(e) => handleChange('numPoints', parseInt(e.target.value))}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Outer Radius</label>
            <input
              type="number"
              value={Math.round(selectedItem.outerRadius)}
              onChange={(e) => handleChange('outerRadius', parseFloat(e.target.value))}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Inner Radius</label>
            <input
              type="number"
              value={Math.round(selectedItem.innerRadius)}
              onChange={(e) => handleChange('innerRadius', parseFloat(e.target.value))}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            />
          </div>
        </>
      )}

      {/* Line Properties */}
      {selectedItem.type === 'line' && (
        <>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Stroke Color</label>
            <input
              type="color"
              value={selectedItem.stroke}
              onChange={(e) => handleChange('stroke', e.target.value)}
              className="w-full h-10 rounded cursor-pointer border border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Stroke Width</label>
            <input
              type="number"
              min="1"
              max="20"
              value={selectedItem.strokeWidth}
              onChange={(e) => handleChange('strokeWidth', parseFloat(e.target.value))}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
            />
          </div>
        </>
      )}

      {/* Image Properties */}
      {selectedItem.type === 'image' && (
        <>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Size</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-500">Width</label>
                <input
                  type="number"
                  value={Math.round(selectedItem.width)}
                  onChange={(e) => handleChange('width', parseFloat(e.target.value))}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Height</label>
                <input
                  type="number"
                  value={Math.round(selectedItem.height)}
                  onChange={(e) => handleChange('height', parseFloat(e.target.value))}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Rotation */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Rotation</label>
        <input
          type="range"
          min="0"
          max="360"
          value={Math.round(selectedItem.rotation)}
          onChange={(e) => handleChange('rotation', parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="text-xs text-gray-500 text-center">
          {Math.round(selectedItem.rotation)}°
        </div>
      </div>

      {/* Opacity */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Opacity</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={selectedItem.opacity || 1}
          onChange={(e) => handleChange('opacity', parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="text-xs text-gray-500 text-center">
          {Math.round((selectedItem.opacity || 1) * 100)}%
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border-t pt-4 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => duplicateShape(selectedItem.id)}
            className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Duplicate
          </button>
          <button
            onClick={copyShape}
            className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Copy
          </button>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-700">Layer Order</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={bringToFront}
              className="px-3 py-2 text-xs bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              To Front
            </button>
            <button
              onClick={sendToBack}
              className="px-3 py-2 text-xs bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              To Back
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-700">Flip</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={flipHorizontal}
              className="px-3 py-2 text-xs bg-purple-600 text-white rounded-md hover:bg-purple-700"
            >
              Horizontal
            </button>
            <button
              onClick={flipVertical}
              className="px-3 py-2 text-xs bg-purple-600 text-white rounded-md hover:bg-purple-700"
            >
              Vertical
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-700">Align</p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={alignLeft}
              className="px-2 py-2 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Left
            </button>
            <button
              onClick={alignCenter}
              className="px-2 py-2 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Center
            </button>
            <button
              onClick={alignRight}
              className="px-2 py-2 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Right
            </button>
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Delete Shape
        </button>
      </div>
    </div>
  )
}

export default PropertiesPanel
