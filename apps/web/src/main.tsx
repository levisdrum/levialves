import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "@levi/tokens/styles.css";
import "@levi/ui/styles.css";
import "./App.css";

const root = document.getElementById("root")!;
const english = /\/en\/(?:index\.html)?$/.test(location.pathname);
document.documentElement.lang = english ? "en-US" : "pt-BR";
const app = <StrictMode><App locale={english ? "en" : "pt"} /></StrictMode>;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
