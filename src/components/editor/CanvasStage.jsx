import { useRef, useEffect, useState } from 'react'
import { Stage, Layer, Rect, Circle, Text, Transformer, Star, Line, Image as KonvaImage } from 'react-konva'
import { useEditor } from '../../hooks/useEditor'

function CanvasStage() {
  const {
    items,
    selectedId,
    stageSize,
    canvasBackground,
    selectShape,
    updateShape,
    clearSelection,
  } = useEditor()

  const stageRef = useRef(null)
  const transformerRef = useRef(null)
  const [images, setImages] = useState({})
  const [editingText, setEditingText] = useState(null)

  // Update transformer when selection changes
  useEffect(() => {
    if (transformerRef.current && selectedId) {
      const stage = stageRef.current
      const selectedNode = stage.findOne(`#${selectedId}`)
      if (selectedNode) {
        transformerRef.current.nodes([selectedNode])
        transformerRef.current.getLayer().batchDraw()
      }
    } else if (transformerRef.current) {
      transformerRef.current.nodes([])
      transformerRef.current.getLayer().batchDraw()
    }
  }, [selectedId])

  // Load images
  useEffect(() => {
    const imageItems = items.filter((item) => item.type === 'image' && item.src)
    imageItems.forEach((item) => {
      if (!images[item.id]) {
        const img = new window.Image()
        img.src = item.src
        img.onload = () => {
          setImages((prev) => ({ ...prev, [item.id]: img }))
        }
      }
    })
  }, [items])

  const handleStageClick = (e) => {
    // Click on stage clears selection
    if (e.target === e.target.getStage()) {
      clearSelection()
    }
  }

  const handleShapeClick = (id) => {
    selectShape(id)
  }

  const handleTextDblClick = (item) => {
    // Start editing text
    setEditingText(item.id)
    
    // Create textarea
    const textNode = stageRef.current.findOne(`#${item.id}`)
    const stage = stageRef.current
    const stageBox = stage.container().getBoundingClientRect()
    
    const areaPosition = {
      x: stageBox.left + textNode.x(),
      y: stageBox.top + textNode.y(),
    }

    // Create textarea element
    const textarea = document.createElement('textarea')
    document.body.appendChild(textarea)

    // Style textarea
    textarea.value = item.text
    textarea.style.position = 'absolute'
    textarea.style.top = areaPosition.y + 'px'
    textarea.style.left = areaPosition.x + 'px'
    textarea.style.width = textNode.width() + 'px'
    textarea.style.height = textNode.height() + 20 + 'px'
    textarea.style.fontSize = item.fontSize + 'px'
    textarea.style.fontFamily = item.fontFamily
    textarea.style.border = '2px solid #8B5CF6'
    textarea.style.padding = '4px'
    textarea.style.margin = '0px'
    textarea.style.overflow = 'hidden'
    textarea.style.background = 'white'
    textarea.style.outline = 'none'
    textarea.style.resize = 'none'
    textarea.style.lineHeight = '1.2'
    textarea.style.transformOrigin = 'left top'
    textarea.style.textAlign = 'left'
    textarea.style.color = item.fill
    textarea.style.zIndex = '1000'

    textarea.focus()
    textarea.select()

    const removeTextarea = () => {
      textarea.parentNode?.removeChild(textarea)
      setEditingText(null)
    }

    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        updateShape(item.id, { text: textarea.value })
        removeTextarea()
      }
      if (e.key === 'Escape') {
        removeTextarea()
      }
    })

    textarea.addEventListener('blur', () => {
      updateShape(item.id, { text: textarea.value })
      removeTextarea()
    })
  }

  const handleDragEnd = (id, e) => {
    updateShape(id, {
      x: e.target.x(),
      y: e.target.y(),
    })
  }

  const handleTransformEnd = (id, e) => {
    const node = e.target
    const scaleX = node.scaleX()
    const scaleY = node.scaleY()

    // Reset scale and apply to width/height
    node.scaleX(1)
    node.scaleY(1)

    const attrs = {
      x: node.x(),
      y: node.y(),
      rotation: node.rotation(),
    }

    // Update dimensions based on shape type
    if (node.className === 'Rect') {
      attrs.width = Math.max(5, node.width() * scaleX)
      attrs.height = Math.max(5, node.height() * scaleY)
    } else if (node.className === 'Circle') {
      attrs.radius = Math.max(5, node.radius() * Math.max(scaleX, scaleY))
    } else if (node.className === 'Star') {
      attrs.outerRadius = Math.max(5, node.outerRadius() * Math.max(scaleX, scaleY))
      attrs.innerRadius = Math.max(3, node.innerRadius() * Math.max(scaleX, scaleY))
    } else {
      // For other shapes, keep the scale
      attrs.scaleX = scaleX
      attrs.scaleY = scaleY
    }

    updateShape(id, attrs)
  }

  const renderShape = (item) => {
    const commonProps = {
      key: item.id,
      id: item.id,
      x: item.x,
      y: item.y,
      rotation: item.rotation,
      draggable: item.draggable && editingText !== item.id,
      onClick: () => handleShapeClick(item.id),
      onTap: () => handleShapeClick(item.id),
      onDragEnd: (e) => handleDragEnd(item.id, e),
      onTransformEnd: (e) => handleTransformEnd(item.id, e),
    }

    switch (item.type) {
      case 'rect':
        return (
          <Rect
            {...commonProps}
            width={item.width}
            height={item.height}
            fill={item.fill}
          />
        )
      case 'circle':
        return <Circle {...commonProps} radius={item.radius} fill={item.fill} />
      case 'text':
        return (
          <Text
            {...commonProps}
            text={item.text}
            fontSize={item.fontSize}
            fill={item.fill}
            fontFamily={item.fontFamily}
            onDblClick={() => handleTextDblClick(item)}
            onDblTap={() => handleTextDblClick(item)}
            visible={editingText !== item.id}
          />
        )
      case 'star':
        return (
          <Star
            {...commonProps}
            numPoints={item.numPoints}
            innerRadius={item.innerRadius}
            outerRadius={item.outerRadius}
            fill={item.fill}
          />
        )
      case 'line':
        return (
          <Line
            {...commonProps}
            points={item.points}
            stroke={item.stroke}
            strokeWidth={item.strokeWidth}
            lineCap="round"
            lineJoin="round"
          />
        )
      case 'image':
        return images[item.id] ? (
          <KonvaImage
            {...commonProps}
            image={images[item.id]}
            width={item.width}
            height={item.height}
          />
        ) : null
      default:
        return null
    }
  }

  return (
    <Stage
      ref={stageRef}
      width={stageSize.width}
      height={stageSize.height}
      onClick={handleStageClick}
      onTap={handleStageClick}
      style={{ background: canvasBackground }}
    >
      <Layer>
        {items.map(renderShape)}
        <Transformer
          ref={transformerRef}
          boundBoxFunc={(oldBox, newBox) => {
            // Limit resize
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      </Layer>
    </Stage>
  )
}

export default CanvasStage
