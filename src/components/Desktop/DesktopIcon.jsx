import { useState, useRef } from "react"
import Draggable from "react-draggable"
import { useNavigate } from "react-router-dom"
import useWindowStore from "../../hooks/useWindowStore"

function DesktopIcon({ icon, isSelected, onSelect }) {
  const [clickTimeout, setClickTimeout] = useState(null)
  const navigate = useNavigate()
  const openWindow = useWindowStore((state) => state.openWindow)
  const nodeRef = useRef(null)

  const handleClick = (e) => {
    e.stopPropagation()

    // Clear any existing timeout
    if (clickTimeout) {
      clearTimeout(clickTimeout)
      setClickTimeout(null)
      // This is a double-click
      handleDoubleClick()
    } else {
      // This is a single click - set selection and start timeout
      onSelect(icon.id)
      const timeout = setTimeout(() => {
        setClickTimeout(null)
      }, 300)
      setClickTimeout(timeout)
    }
  }

  const handleDoubleClick = () => {
    // Execute the icon's action based on type
    if (icon.action === "navigate") {
      navigate(icon.actionData)
    } else if (icon.action === "externalLink") {
      window.open(icon.actionData, "_blank")
    } else if (icon.action === "openWindow") {
      openWindow({
        id: icon.id,
        title: icon.actionData.title,
        icon: icon.actionData.icon,
        component: icon.actionData.component,
        componentProps: { files: icon.actionData.files },
      })
    }
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      defaultPosition={icon.position}
      bounds="parent"
      handle=".desktop-icon"
    >
      <div
        ref={nodeRef}
        className={`desktop-icon ${isSelected ? "selected" : ""}`}
        onClick={handleClick}
      >
        <div className="desktop-icon-image">{icon.icon}</div>
        <div className="desktop-icon-label">{icon.label}</div>
      </div>
    </Draggable>
  )
}

export default DesktopIcon