import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import "./index.css";
import "./assets/bot.scss";
import store from "./store/store";
import { BrowserRouter as Router } from "react-router-dom";

const ssBot = document.createElement("div");
ssBot.id = "socialsparsh-bot";

const ssbFrame = document.createElement("iframe");
ssbFrame.id = "ssb-frame";

const root = ReactDOM.createRoot(
  document.getElementById("socialsparsh-bot") || ssBot
);

root.render(
  // <React.StrictMode>
  <Provider store={store}>
    <Router>
      <App />
    </Router>
  </Provider>
  // </React.StrictMode>
);
document.body.appendChild(ssBot);

ssBot.append(ssbFrame);
