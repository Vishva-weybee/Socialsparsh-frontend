import { createRoot } from "react-dom/client";
// Axios
import axios from "axios";
// Apps
import { MetronicI18nProvider } from "./_metronic/i18n/Metronici18n";
/**
 * TIP: Replace this style import with rtl styles to enable rtl mode
 *
 * import './_metronic/assets/css/style.rtl.css'
 **/
import AppRoutes from "./app/routes/AppRoutes";
import { AuthProvider, setupAxios } from "./app/components/auth";
import "./index.scss";
import "react-toastify/dist/ReactToastify.css";
import { Provider } from "react-redux";
import store from "./app/store/store";
import { ToastContainer } from "react-toastify";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/**
 * Creates `axios-mock-adapter` instance for provided `axios` instance, add
 * basic Metronic mocks and returns it.
 *
 * @see https://github.com/ctimmerm/axios-mock-adapter
 */
/**
 * Inject Metronic interceptors for axios.
 *
 * @see https://github.com/axios/axios#interceptors
 */
setupAxios(axios);
const client = new QueryClient();
const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <MetronicI18nProvider>
      <Provider store={store}>
        <QueryClientProvider client={client}>
          <AuthProvider>
            <AppRoutes />
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              // toastStyle={{ backgroundColor: "#009ef7" }}
              // theme={"dark"}
            />
          </AuthProvider>
        </QueryClientProvider>
      </Provider>
    </MetronicI18nProvider>
  );
}
