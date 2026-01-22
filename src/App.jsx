import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Desktop from "./components/Desktop/Desktop.jsx"
import MyPage from "./pages/MyPage.jsx"
import "./styles/windows95.css"
import "./styles/desktop.css"
import "./styles/taskbar.css"
import "./styles/window.css"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route path="/mypage" element={<MyPage />} />
      </Routes>
    </Router>
  )
}

export default App
