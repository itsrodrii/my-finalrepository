import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { PhotoProvider } from "./context/PhotoContext"
import App from "./App.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PhotoProvider>
      <App />
    </PhotoProvider>
  </StrictMode>
)