import { FC } from "react";
import { Link } from "react-router-dom";
import { toAbsoluteUrl } from "../../../../_metronic/helpers";
import { socialRelativePath } from "../../../helpers/relativePath";
import {
  ADMIN_HOME_PAGE,
  SOCIAL_TEMPLATE_UI,
} from "../../../helpers/RoutesConstant";
import { useAppSelector } from "../../../hooks/hook";

const Error404: FC = () => {
  const details = useAppSelector((state) => state.loginDetailsReducer.data);
  return (
    <>
      {/* begin::Title */}
      <h1 className="fw-bolder fs-2hx text-gray-900 mb-4">Oops!</h1>
      {/* end::Title */}

      {/* begin::Text */}
      <div className="fw-semibold fs-6 text-gray-500 mb-7">
        We can't find that page.
      </div>
      {/* end::Text */}

      {/* begin::Illustration */}
      <div className="mb-3">
        <img
          src={toAbsoluteUrl("/media/auth/404-error.png")}
          className="mw-100 mh-300px theme-light-show"
          alt=""
        />
        <img
          src={toAbsoluteUrl("/media/auth/404-error-dark.png")}
          className="mw-100 mh-300px theme-dark-show"
          alt=""
        />
      </div>
      {/* end::Illustration */}

      {/* begin::Link */}
      <div className="mb-0">
        <Link
          to={
            details?.roleAndPermissions?.roleName === "Admin"
              ? ADMIN_HOME_PAGE
              : "/"
          }
          className="btn btn-sm btn-primary"
        >
          Return Home
        </Link>
      </div>
      {/* end::Link */}
    </>
  );
};

export { Error404 };
