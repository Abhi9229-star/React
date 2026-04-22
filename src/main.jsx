//! JS Way

// const divContainer = document.getElementById("root");
// const h1tag = document.createElement("h1")
// h1tag.textContent = "hello react"
// divContainer.append(h1tag)


//! React Way
import { createRoot } from "react-dom/client";
import App from "./App";
// global css
import "./index.css"
import CodeSplitting from "./AllTopics/21_codeSplitting/CodeSplitting";
createRoot(document.getElementById("root")).render(<App/>)