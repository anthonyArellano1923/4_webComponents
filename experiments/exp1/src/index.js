// Single entry point: load the container component and mount one instance
import "./components/buttonsContainer.js";

// Optional: minimal page reset
const globalStyles = document.createElement("style");
globalStyles.textContent = `
  html, body { margin: 0; padding: 0; box-sizing: border-box; }
`;
document.head.appendChild(globalStyles);

// Create and insert the custom element into the document body
const containerElement = document.createElement("button-container");
document.body.appendChild(containerElement);