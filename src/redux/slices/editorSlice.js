import { createSlice } from '@reduxjs/toolkit'
import { nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  selectedId: null,
  stageSize: { width: 800, height: 600 },
  canvasBackground: '#ffffff',
  history: [],
  historyStep: -1,
  clipboard: null,
}

// Shape factories
const createShape = (type, position) => {
  const id = nanoid()
  const baseShape = {
    id,
    x: position.x,
    y: position.y,
    rotation: 0,
    draggable: true,
  }

  switch (type) {
    case 'rectangle':
      return {
        ...baseShape,
        type: 'rect',
        width: 100,
        height: 80,
        fill: '#8B5CF6',
      }
    case 'circle':
      return {
        ...baseShape,
        type: 'circle',
        radius: 50,
        fill: '#F59E0B',
      }
    case 'text':
      return {
        ...baseShape,
        type: 'text',
        text: 'Double-click to edit',
        fontSize: 24,
        fill: '#000000',
        fontFamily: 'Arial',
      }
    case 'star':
      return {
        ...baseShape,
        type: 'star',
        numPoints: 5,
        innerRadius: 30,
        outerRadius: 60,
        fill: '#F59E0B',
      }
    case 'line':
      return {
        ...baseShape,
        type: 'line',
        points: [0, 0, 100, 100],
        stroke: '#000000',
        strokeWidth: 2,
      }
    case 'image':
      return {
        ...baseShape,
        type: 'image',
        src: position.src || '',
        width: position.width || 200,
        height: position.height || 200,
      }
    default:
      return baseShape
  }
}

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    addShape: (state, action) => {
      const { type, position } = action.payload
      const shape = createShape(type, position)
      state.items.push(shape)
      state.selectedId = shape.id
    },
    updateShape: (state, action) => {
      const { id, attrs } = action.payload
      const item = state.items.find((i) => i.id === id)
      if (item) {
        Object.assign(item, attrs)
      }
    },
    deleteShape: (state, action) => {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
      if (state.selectedId === id) {
        state.selectedId = null
      }
    },
    selectShape: (state, action) => {
      state.selectedId = action.payload
    },
    clearSelection: (state) => {
      state.selectedId = null
    },
    setCanvasBackground: (state, action) => {
      state.canvasBackground = action.payload
    },
    loadCanvas: (state, action) => {
      const { items, canvasBackground } = action.payload
      state.items = items || []
      state.canvasBackground = canvasBackground || '#ffffff'
      state.selectedId = null
    },
    clearCanvas: (state) => {
      state.items = []
      state.selectedId = null
      state.canvasBackground = '#ffffff'
    },
    duplicateShape: (state, action) => {
      const id = action.payload
      const item = state.items.find((i) => i.id === id)
      if (item) {
        const duplicate = { 
          ...item, 
          id: nanoid(), 
          x: item.x + 20, 
          y: item.y + 20 
        }
        state.items.push(duplicate)
        state.selectedId = duplicate.id
      }
    },
    copyShape: (state) => {
      if (state.selectedId) {
        const item = state.items.find((i) => i.id === state.selectedId)
        if (item) {
          state.clipboard = { ...item }
        }
      }
    },
    pasteShape: (state) => {
      if (state.clipboard) {
        const duplicate = { 
          ...state.clipboard, 
          id: nanoid(), 
          x: state.clipboard.x + 20, 
          y: state.clipboard.y + 20 
        }
        state.items.push(duplicate)
        state.selectedId = duplicate.id
      }
    },
    bringToFront: (state) => {
      if (state.selectedId) {
        const index = state.items.findIndex((i) => i.id === state.selectedId)
        if (index !== -1) {
          const item = state.items.splice(index, 1)[0]
          state.items.push(item)
        }
      }
    },
    sendToBack: (state) => {
      if (state.selectedId) {
        const index = state.items.findIndex((i) => i.id === state.selectedId)
        if (index !== -1) {
          const item = state.items.splice(index, 1)[0]
          state.items.unshift(item)
        }
      }
    },
    flipHorizontal: (state) => {
      if (state.selectedId) {
        const item = state.items.find((i) => i.id === state.selectedId)
        if (item) {
          item.scaleX = (item.scaleX || 1) * -1
        }
      }
    },
    flipVertical: (state) => {
      if (state.selectedId) {
        const item = state.items.find((i) => i.id === state.selectedId)
        if (item) {
          item.scaleY = (item.scaleY || 1) * -1
        }
      }
    },
    alignLeft: (state) => {
      if (state.selectedId) {
        const item = state.items.find((i) => i.id === state.selectedId)
        if (item) {
          item.x = 0
        }
      }
    },
    alignCenter: (state) => {
      if (state.selectedId) {
        const item = state.items.find((i) => i.id === state.selectedId)
        if (item) {
          item.x = state.stageSize.width / 2
        }
      }
    },
    alignRight: (state) => {
      if (state.selectedId) {
        const item = state.items.find((i) => i.id === state.selectedId)
        if (item) {
          item.x = state.stageSize.width
        }
      }
    },
  },
})

export const {
  addShape,
  updateShape,
  deleteShape,
  selectShape,
  clearSelection,
  setCanvasBackground,
  loadCanvas,
  clearCanvas,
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
} = editorSlice.actions

export default editorSlice.reducer
