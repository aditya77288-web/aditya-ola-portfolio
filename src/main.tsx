import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/global.css";
import { PortfolioEditorProvider } from "./context/PortfolioEditorContext";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PortfolioEditorProvider>
      <App />
    </PortfolioEditorProvider>
  </StrictMode>
);
