import { FC } from "react";
import { useLocation } from "react-router";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { checkIsActive, KTSVG } from "../../../../helpers";

type Props = {
  to: string | undefined;
  title: string | undefined;
  icon?: string;
  fontIcon?: string;
  hasArrow?: boolean;
  hasBullet?: boolean;
  isRightIcon?: boolean;
  tab?: string;
};

const MenuItem: FC<Props> = ({
  to,
  title,
  icon,
  fontIcon,
  hasArrow = false,
  hasBullet = false,
  isRightIcon = false,
  tab,
}) => {
  const { pathname } = useLocation();

  return (
    <div className="menu-item me-lg-1">
      {to && title && (
        <>
          <Link
            className={clsx("fs-sm-5 menu-link px-3 py-3 bg-hover-opacity-0", {
              "active menu-here bg-transparent bg-hover-opacity-0":
                (tab && pathname.includes(tab)) || checkIsActive(pathname, to),
            })}
            to={to}
          >
            {hasBullet && (
              <span className="menu-bullet">
                <span className="bullet bullet-dot"></span>
              </span>
            )}

            {icon && (
              <span className="menu-icon">
                <KTSVG path={icon} className="svg-icon-2" />
              </span>
            )}

            {fontIcon && !isRightIcon && (
              <span className="menu-icon">
                <i className={clsx("fs-3", fontIcon)}></i>
              </span>
            )}

            <span className="menu-title">{title}</span>

            {fontIcon && isRightIcon && (
              <span className="menu-icon mx-0">
                <i className={clsx("", fontIcon)}></i>
              </span>
            )}

            {hasArrow && <span className="menu-arrow"></span>}
          </Link>
        </>
      )}
    </div>
  );
};

export { MenuItem };
