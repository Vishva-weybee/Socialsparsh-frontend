import { Outlet } from "react-router-dom";
import { adminRelativePath } from "../../../helpers/relativePath";
import { NavLink } from "react-router-dom";
import sidebar_data, { SidebarItem } from "./sidebarLink";

type Props = {};
export default function AdminLayout({}: Props) {
  const openHangfire = () => {
    // Get the API base URL (same as used for all other API calls)
    let apiUrl = import.meta.env.VITE_REACT_APP_BASE_URL || "https://localhost:7087/";
    
    // Remove trailing slash if present
    apiUrl = apiUrl.replace(/\/$/, "");
    
    // Construct Hangfire URL
    const hangfireUrl = `${apiUrl}/hangfire`;
    
    // Open in same window - cookies are automatically sent
    window.location.href = hangfireUrl;
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12 col-md-12 col-lg-3 col-xl-2 d-none d-lg-block">
          {sidebar_data.map((menu, index) => (
            <div className="card card-custom card-stretch mb-3" key={index}>
              <div className="p-3">
                <ul
                  className="nav fs-5 fw-bolder  flex-column"
                  style={{ color: "#3F4254" }}
                >
                  {menu.list.map((item: SidebarItem, mindex) => {
                    // Handle external links (like Hangfire)
                    if (item.isExternal) {
                      return (
                        <li
                          key={mindex}
                          className="nav-link nav-item mb-2 cursor-pointer"
                          onClick={openHangfire}
                          style={{ cursor: "pointer" }}
                        >
                          <span className="text-hover-primary">{item.name}</span>
                        </li>
                      );
                    }

                    // Regular navigation links
                    return (
                      <NavLink
                        className={`nav-link `}
                        to={adminRelativePath(`${item.key}`)}
                        key={mindex}
                      >
                        {({ isActive }) => (
                          <li
                            className={`nav-item mb-2 ${
                              isActive && "active text-active-primary"
                            }`}
                          >
                            {item.name}
                          </li>
                        )}
                      </NavLink>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="col-12 col-md-12 col-lg-9 col-xl-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
