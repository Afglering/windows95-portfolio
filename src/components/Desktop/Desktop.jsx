import { useState } from "react"
import DesktopIcon from "./DesktopIcon"
import { desktopIcons } from "../../data/desktopIcons"

function Desktop() {
  const [selectedIconId, setSelectedIconId] = useState(null)

  const handleDesktopClick = () => {
    // Deselect all icons when clicking on empty desktop
    setSelectedIconId(null)
  }

  const handleIconSelect = (iconId) => {
    setSelectedIconId(iconId)
  }

  return (
    <div className="desktop" onClick={handleDesktopClick}>
      <div className="desktop-icons-container">
        {desktopIcons.map((icon) => (
          <DesktopIcon
            key={icon.id}
            icon={icon}
            isSelected={selectedIconId === icon.id}
            onSelect={handleIconSelect}
          />
        ))}
      </div>
    </div>
  )
}

export default Desktop