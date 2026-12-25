import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "./styles.css";
import App from "./App.jsx";
const root = document.getElementById("root");
root.firstElementChild ? hydrateRoot(root, <App />) : createRoot(root).render(<App />);
