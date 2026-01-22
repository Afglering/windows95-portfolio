import { cvFiles } from "./cvFiles"
import { educationFiles } from "./educationFiles"

export const desktopIcons = [
  {
    id: "mypage",
    icon: "🌐",
    label: "My Page",
    action: "navigate",
    actionData: "/mypage",
    position: { x: 20, y: 20 },
  },
  {
    id: "education",
    icon: "🎓",
    label: "Education",
    action: "openWindow",
    actionData: {
      component: "FileExplorer",
      title: "Education",
      icon: "🎓",
      files: educationFiles,
    },
    position: { x: 20, y: 120 },
  },
  {
    id: "github",
    icon: "💻",
    label: "GitHub",
    action: "externalLink",
    actionData: "https://github.com/Afglering",
    position: { x: 20, y: 220 },
  },
  {
    id: "music",
    icon: "🎵",
    label: "Music",
    action: "externalLink",
    actionData: "https://soundcloud.com/archetypemusic",
    position: { x: 20, y: 320 },
  },
  {
    id: "cv",
    icon: "📁",
    label: "CV",
    action: "openWindow",
    actionData: {
      component: "FileExplorer",
      title: "CV",
      icon: "📁",
      files: cvFiles,
    },
    position: { x: 20, y: 420 },
  },
]
