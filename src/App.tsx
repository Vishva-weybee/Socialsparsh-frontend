import { Suspense, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { LayoutProvider, LayoutSplashScreen } from "./_metronic/layout/core";
import { MasterInit } from "./_metronic/layout/MasterInit";
import { AuthInit } from "./app/components/auth";
// import { GoogleOAuthProvider } from "@react-oauth/google";
declare global {
  interface Window {
    isNative: boolean;
  }
}
const App: React.FC = () => {
  return (
    <Suspense fallback={<LayoutSplashScreen />}>
      <LayoutProvider>
        <AuthInit>
          <Outlet />
          <MasterInit />
        </AuthInit>
      </LayoutProvider>
    </Suspense>
  );
};

export default App;
// export { App };
