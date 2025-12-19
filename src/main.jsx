import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import { LanguegeProvider } from "./contexts/LanguegeContext.jsx";
import "./utils/i18n";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LanguegeProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </LanguegeProvider>
  </BrowserRouter>
);

// - Импортирован `StrictMode`, но не используется.
