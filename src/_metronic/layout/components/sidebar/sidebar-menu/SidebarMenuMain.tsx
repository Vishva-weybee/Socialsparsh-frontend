// import { SidebarMenuItemWithSub } from "./SidebarMenuItemWithSub";
import { SidebarMenuItem } from "./SidebarMenuItem";
import { adminRelativePath } from "../../../../../app/helpers/relativePath";
import sidebar_data from "@src/app/components/Layout/Admin/sidebarLink";
import React from "react";

const SidebarMenuMain = () => {
  return (
    <>
      {sidebar_data.map((item, i) => (
        <React.Fragment key={i}>
          <SidebarMenuItem
            to={"#"}
            icon={item.icon}
            title={item.title}
            fontIcon="bi-app-indicator"
          />
          {item.list.map((menu, index) => (
            <SidebarMenuItem
              to={adminRelativePath(menu.key)}
              title={menu.name}
              key={index}
            />
          ))}
          <hr style={{ borderTop: "dotted 1px" }} />
        </React.Fragment>
      ))}

      {/* <SidebarMenuItemWithSub
          to="#"
          title={WEBSITE_CMS}
          fontIcon="bi-archive"
        >
          <SidebarMenuItem
            to={cmsRelativePath(CMS_TEMPLATE)}
            hasBullet={true}
            title="Templates"
          />
          
       
        </SidebarMenuItemWithSub>
      */}
    </>
  );
};

export { SidebarMenuMain };
