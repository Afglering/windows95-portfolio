import { create } from "zustand"

const useWindowStore = create((set) => ({
  windows: [],
  nextZindex: 100,

  // Open a new window or bring an existing one to the front
  openWindow: (windowConfig) =>
    set((state) => {
      // Check if the window already exists
      const existingWindow = state.windows.find((w) => w.id === windowConfig.id)
      if (existingWindow) {
        // Bring it to front and restore if minimized
        return {
          windows: state.windows.map((w) =>
            w.id === windowConfig.id
              ? { ...w, isMinimized: false, zIndex: state.nextZIndex }
              : w
          ),
          nextZIndex: state.nextZIndex + 1,
        }
      }

      // Create new window with defaults
      return {
        windows: [
          ...state.windows,
          {
            id: windowConfig.id,
            title: windowConfig.title,
            icon: windowConfig.icon,
            component: windowConfig.component,
            componentProps: windowConfig.componentProps || {},
            zIndex: state.nextZIndex,
            isMinimized: false,
            isMaximized: false,
            position: windowConfig.position || {
              x: 100 + state.windows.length * 30,
              y: 100 + state.windows.length * 30,
            },
            size: windowConfig.size || { width: 600, height: 400 },
          },
        ],
        nextZIndex: state.nextZIndex + 1,
      }
    }),

  closeWindow: (windowId) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== windowId),
    })),

  minimizeWindow: (windowId) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, isMinimized: true } : w
      ),
    })),

  maximizeWindow: (windowId) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, isMaximized: !w.isMaximized } : w
      ),
    })),

  focusWindow: (windowId) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, zIndex: state.nextZIndex } : w
      ),
      nextZIndex: state.nextZIndex + 1,
    })),

  updateWindowPosition: (windowId, position) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, position } : w
      ),
    })),

  updateWindowSize: (windowId, size) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === windowId ? { ...w, size } : w
      ),
    })),
}))

export default useWindowStore
