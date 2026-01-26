import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux"; // 1. استيراد الـ Provider
import { store } from "./store"; // 2. استيراد الـ Store اللي عملناه
import App from "./App";
import "./App.css";
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);

root.render(
  <React.StrictMode>
    {/* 3. تغليف الـ App بالـ Provider وتمرير الـ store */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
