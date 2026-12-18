import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { useChatStore } from "./stores/useChatStore";

const container = document.getElementById("root");
if (!container) throw new Error("Élément racine introuvable");

// L'historique est chargé avant le premier rendu pour ne rien écraser.
void useChatStore
  .getState()
  .hydrate()
  .finally(() => {
    createRoot(container).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
