import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/source-sans-3";
import "./index.css";

// Prevent browser extensions (e.g. MetaMask) from crashing the app with unhandled rejections
window.addEventListener("unhandledrejection", (event) => {
  if (event.reason?.message?.includes("MetaMask")) {
    event.preventDefault();
    console.warn("Suppressed MetaMask extension error:", event.reason.message);
  }
});

createRoot(document.getElementById("root")!).render(<App />);
