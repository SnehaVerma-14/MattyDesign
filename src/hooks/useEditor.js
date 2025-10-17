import { useSelector, useDispatch } from 'react-redux'
import {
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
} from '../redux/slices/editorSlice'

export const useEditor = () => {
  const dispatch = useDispatch()
  const { items, selectedId, stageSize, canvasBackground, clipboard } = useSelector(
    (state) => state.editor
  )

  const selectedItem = items.find((item) => item.id === selectedId)

  return {
    items,
    selectedId,
    selectedItem,
    stageSize,
    canvasBackground,
    clipboard,
    addShape: (type, position) => dispatch(addShape({ type, position })),
    updateShape: (id, attrs) => dispatch(updateShape({ id, attrs })),
    deleteShape: (id) => dispatch(deleteShape(id)),
    selectShape: (id) => dispatch(selectShape(id)),
    clearSelection: () => dispatch(clearSelection()),
    setCanvasBackground: (color) => dispatch(setCanvasBackground(color)),
    loadCanvas: (canvasData) => dispatch(loadCanvas(canvasData)),
    clearCanvas: () => dispatch(clearCanvas()),
    duplicateShape: (id) => dispatch(duplicateShape(id)),
    copyShape: () => dispatch(copyShape()),
    pasteShape: () => dispatch(pasteShape()),
    bringToFront: () => dispatch(bringToFront()),
    sendToBack: () => dispatch(sendToBack()),
    flipHorizontal: () => dispatch(flipHorizontal()),
    flipVertical: () => dispatch(flipVertical()),
    alignLeft: () => dispatch(alignLeft()),
    alignCenter: () => dispatch(alignCenter()),
    alignRight: () => dispatch(alignRight()),
  }
}
