import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        transition={{ type: "tween", ease: [0.2, 0.8, 0.2, 1], duration: 0.35 }}
        reducedMotion="user"
      >
        <App />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
);
