import { useEffect } from "react";
import { useLocation } from "react-router";
import clsx from "clsx";
import { useLayout } from "../../core";
import { DrawerComponent } from "../../../assets/ts/components";
import { WithChildren } from "../../../helpers";
import { useScreenWidth } from "../../../../app/helpers/helperFunction";
import { CMS_MANAGE_CONTENT } from "@src/app/helpers/RoutesConstant";

const hideMobileNavPaths: string[] = [
  "add-post",
  "profile",
  "bot",
  "card",
  "campaign",
  CMS_MANAGE_CONTENT,
];

const Content = ({ children }: WithChildren) => {
  const { config, classes } = useLayout();
  const screenWidth = useScreenWidth();
  const { pathname } = useLocation();
  const appContentContainer = config.app?.content?.container;

  useEffect(() => {
    DrawerComponent.hideAll();
  }, [location]);

  const displayMobileNav =
    pathname == "/home"
      ? false
      : screenWidth < 992 &&
        !hideMobileNavPaths.some((path: string) => pathname.includes(path));

  return (
    <div
      id="kt_app_content"
      className={`${clsx(
        "flex-column-fluid",
        classes.content.join(" "),
        config?.app?.content?.class,
        {
          "p-0":
            pathname.includes("edit-template-layout") ||
            pathname.includes("create-frame"),
        }
      )}`}
    >
      {appContentContainer ? (
        <div
          id="kt_app_content_container"
          className={`${clsx("", classes.contentContainer.join(" "), {
            "container-xxl": appContentContainer === "fixed",
            "container-fluid p-0 ": appContentContainer === "fluid",
            "p-md-4":
              !pathname.includes("edit-template-layout") &&
              !pathname.includes("create-frame"),
            "page-wrapper-for-mobile-bottom": displayMobileNav,
          })}`}
        >
          {children}
        </div>
      ) : (
        <>{children}</>
      )}
    </div>
  );
};

export { Content };
