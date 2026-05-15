import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./pages/home";
import { GlobalStyle } from "./styles/GlobalStyle";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GlobalStyle />
    <Home />
  </StrictMode>,
);
