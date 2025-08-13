import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueenAritCircle } from "./screens/QueenAritCircle/QueenAritCircle";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <QueenAritCircle />
  </StrictMode>,
);
