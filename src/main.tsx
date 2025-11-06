import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { App } from "./app/App.tsx";

const root = document.getElementById("root");

if (root === null) {
  throw new Error(
    "Failed to initialize react application: root element not found",
  );
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
