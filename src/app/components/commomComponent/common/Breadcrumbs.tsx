import { Fragment, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export interface Props {
  breadcrumbClass?: string;
}

export const Breadcrumbs: React.FC<Props> = ({ breadcrumbClass }) => {
  const capitalLetter = (s: string) => {
    return s && s.charAt(0).toUpperCase() + s.slice(1);
  };

  const location = useLocation();

  const [cruumbs, setCrumbs] = useState<any>();

  useEffect(() => {
    setCrumbs(location.pathname.split("/").filter((crumb: any) => crumb !== "" && crumb !== "bot" && crumb !== "web" && crumb !== "social"));
  }, []);

  let currentLink = "";

  const crumbs = cruumbs?.map((crumb: any, index: any) => {
    currentLink += `/${crumb}`;
    return (
      <Fragment key={index}>
        <div>
          <Link to={`${currentLink}`} className={`text-${index === cruumbs.length - 1 ? " cursor-default primary pe-none" : "muted"} head5`}>
            {/* {capitalLetter(crumb)} */}
            {crumb}
          </Link>
        </div>
        {/* {index === cruumbs.length - 1 ? <></> : <span className="mx-1 text-muted">/</span>} */}
        {index === cruumbs.length - 1 ? (
          <></>
        ) : (
          <span className="svg-icon svg-icon-2 svg-icon-primary mx-1 lh-base">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12.6343 12.5657L8.45001 16.75C8.0358 17.1642 8.0358 17.8358 8.45001 18.25C8.86423 18.6642 9.5358 18.6642 9.95001 18.25L15.4929 12.7071C15.8834 12.3166 15.8834 11.6834 15.4929 11.2929L9.95001 5.75C9.5358 5.33579 8.86423 5.33579 8.45001 5.75C8.0358 6.16421 8.0358 6.83579 8.45001 7.25L12.6343 11.4343C12.9467 11.7467 12.9467 12.2533 12.6343 12.5657Z"
                fill="currentColor"
              ></path>
            </svg>
          </span>
        )}
      </Fragment>
    );
  });

  return (
    <div className={`${breadcrumbClass ? breadcrumbClass : ""}`}>
      <ol className="c-breadcrumbs d-flex fw-bold p-0 m-0">{crumbs}</ol>
    </div>
  );
};
