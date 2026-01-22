import { Link } from "react-router-dom"

function MyPage() {
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1>My Page - Coming Soon!</h1>
      <p> This will be a MySpace-inspired introduction page</p>
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#008080",
          color: "white",
          textDecoration: "none",
          borderRadius: "3px",
        }}
      >
        ← Back to Desktop
      </Link>
    </div>
  )
}

export default MyPage
