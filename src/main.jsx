import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HeroUIProvider } from "@heroui/react";
import CounterContextProvider from "./Context/CounterContext.jsx";
import AuthContextProvider from "./Context/AuthContext.jsx";
import { Provider } from "react-redux";
import { store } from "./redux/store.js";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
      <HeroUIProvider>
        <CounterContextProvider>
          <AuthContextProvider>
            <App />
          </AuthContextProvider>
        </CounterContextProvider>
      </HeroUIProvider>
  </Provider>
);
