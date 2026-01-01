/* eslint-disable react-hooks/exhaustive-deps */
import clsx from "clsx";
import { useLayout } from "../../core";

import SidebarLogo from "../sidebar/SidebarLogo";
import Navbar from "./Navbar";
import { Header } from "./Header";
import { matchRoutes, useLocation, useRoutes } from "react-router";
import { useWindowSize } from "@src/_helpers/useWindowSize";

interface Props {
  // permissions: any;
}
const customHeader = [
  "/post/add-post/:id",
  "/post/add-post-update",
  "/web/add-latest-updates",
  "/web/manage-content/:id",
  "/bot/create-bot",
  "/bot/settings/:id",
  "/bot/edit-bot/:id",
  "/bot/deploy/:id",
  "/bot/analytics/:id",
  "/card/create-card",
  "/card/edit-card/:id",
  "/card/analytics/:id",
  "/whatsapp/message-template/add",
  "/whatsapp/contact-messages/:id",
  "/whatsapp/campaigns/add",
  "/whatsapp/campaigns/details/:id",
  "/whatsapp/campaigns/view/:id",
  "/web/latest-updates/:id",
  "/web/analytics/newsletter-subscribers",
  "/web/analytics/contact-form-responses",
];
const routes = customHeader.map((item) => {
  return {
    path: item,
  };
});

const HeaderWrapper: React.FC<Props> = () => {
  const { isMobile } = useWindowSize();
  const { config, classes } = useLayout();
  if (!config.app?.header?.display) {
    return null;
  }
  const location = useLocation();
  const match = matchRoutes(routes, location);

  if (match && match.length > 0) {
    const { route } = match[0];
    if (customHeader.includes(route.path) && isMobile) {
      return <div className={`app-header`}></div>;
    }
  }

  return (
    <div className={`app-header`}>
      <div
        className={clsx(
          "app-container flex-lg-grow-1 pb-0",
          classes.headerContainer.join(" "),
          config.app?.header?.default?.containerClass
        )}
      >
        {config.app.sidebar?.display && (
          <div className="d-flex align-items-start">
            <SidebarLogo />
          </div>
        )}
        <div className="d-flex align-items-center justify-content-end">
          <div className="app-header-menu">
            <Header />
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-end">
          <Navbar />
        </div>
      </div>
    </div>
  );
};

export default HeaderWrapper;
