import React from "react";
import ReactDOM from "react-dom/client";
import CameraFeed from "./components/CameraFeed";

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <CameraFeed />
  </React.StrictMode>
);

