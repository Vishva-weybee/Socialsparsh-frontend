import ReactGA from "react-ga4";

export const initializeGA = () => {
  ReactGA.initialize("G-RT2JP9ZQ74", {
    testMode: import.meta.env.VITE_REACT_APP_MODE !== "live",
  });
  if (localStorage.getItem("userName")) {
    ReactGA.set({
      userId: localStorage.getItem("userName"),
    });
  }
};
