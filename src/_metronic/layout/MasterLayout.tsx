import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ScrollTop } from "./components/scroll-top";
import { Content } from "./components/content";
import { Sidebar } from "./components/sidebar";
import { ThemeModeProvider } from "../partials";
import BotDrawerMessenger from "../../app/components/pages/bot/TestFlow/BotDrawerMessenger";
import { PageDataProvider } from "./core";
import { reInitMenu } from "../helpers";
import { ToolbarWrapper } from "./components/toolbar";
import {
  postToReactNative,
  useScreenWidth,
} from "../../app/helpers/helperFunction";
import MobileDrawer from "../../app/components/commomComponent/common/Navbar/MobileDrawer";
import ProfileDrawer from "../../app/components/commomComponent/common/Navbar/ProfileDrawer";
import HeaderWrapper from "./components/header/HeaderWrapper";
import MobileNav from "../../app/components/commomComponent/common/Navbar/MobileNav";
import { getAuth, getRole } from "@src/app/components/auth";
import { useWindowSize } from "@src/_helpers/useWindowSize";

const headerHiddenPaths: string[] = [];

const mobileNavHiddenPaths: string[] = [
  "add-post",
  "bot",
  "profile",
  "card",
  "manage-content",
  "campaign",
  "admin",
];

const MasterLayout = () => {
  const location = useLocation();
  const path = location.pathname;
  useEffect(() => {
    reInitMenu();
  }, [location.key]);

  const { isMobile } = useWindowSize();

  const screenWidth = useScreenWidth();

  const isHeaderHidden =
    path.includes("on-boarding") ||
    (isMobile && headerHiddenPaths.some((i: string) => path.includes(i)));

  const isDisplayMobileNav = !mobileNavHiddenPaths.some((i: string) =>
    path.includes(i)
  );

  useEffect(() => {
    postToReactNative({
      isLast: location.pathname === "/post/home",
      token: getAuth(),
      role : getRole(),
    });
  }, [location.pathname]);

  return (
    <PageDataProvider>
      <ThemeModeProvider>
        <div
          className={`d-flex flex-column flex-root app-root`}
          id="kt_app_root"
        >
          <div
            className="app-page flex-column flex-column-fluid"
            id="kt_app_page"
          >
            {!isHeaderHidden && <HeaderWrapper />}
            <div
              className={`app-wrapper flex-column flex-row-fluid ${
                isHeaderHidden && "mt-0"
              }`}
              id="kt_app_wrapper"
            >
              <Sidebar />
              <div
                className="app-main flex-column flex-row-fluid"
                id="kt_app_main"
              >
                <div className="d-flex flex-column flex-column-fluid">
                  <ToolbarWrapper />
                  <Content>
                    <Outlet />
                  </Content>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BotDrawerMessenger />

        {screenWidth < 992 && (
          <>
            <ProfileDrawer />
            <MobileDrawer />
            {isDisplayMobileNav && path !== "/home" && <MobileNav />}
          </>
        )}

        <ScrollTop />
      </ThemeModeProvider>
    </PageDataProvider>
  );
};

export { MasterLayout };
export default MasterLayout;
