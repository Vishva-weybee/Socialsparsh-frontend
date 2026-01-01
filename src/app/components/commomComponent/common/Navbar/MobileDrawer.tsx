import { Link, useLocation } from "react-router-dom";
import { connect } from "react-redux";
import { Fragment } from "react";
import { appsInfo } from "../../../../helpers/globalVariables";
import { getRoute } from "@src/app/helpers/helperFunction";

export interface props {
  permissions: any;
  apps: number[];
  domainDetails: any;
}
const MobileDrawer: React.FC<props> = ({
  permissions,
  apps,
  domainDetails,
}) => {
  const location = useLocation();

  // Filter apps that are assigned to the user
  const assignedApps = appsInfo.filter((info: any) => apps?.includes(info.id));

  return (
    <>
      <div
        className="offcanvas offcanvas-bottom h-auto"
        tabIndex={-1}
        id="offcanvasBottom"
        aria-labelledby="offcanvasBottomLabel"
      >
        <div className="card h-auto" style={{ borderTop: '15px solid var(--kt-border-dashed-color)', borderBottom: '15px solid var(--kt-border-dashed-color)', borderRadius: '0px' }}>
          <div className="card-body border-top py-0">
            <div className="">
              {assignedApps.map((info: any, index: number) => {
                const isFirst = index === 0;
                const isLast = index === assignedApps.length - 1;
                
                return (
                  <Fragment key={info.id}>
                    <Link to={`${getRoute(info, domainDetails?.isHosted)}`}>
                      <div
                        className={`d-flex align-items-center ${
                          isFirst ? "mt-5" : ""
                        } ${isLast ? "mb-5" : ""}`}
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                      >
                        <img src={info.logo} className="w-30px me-6" alt="" />
                        <span
                          className={`fs-5  fw-bold  ${
                            location.pathname.includes(info.app)
                              ? "text-primary"
                              : "text-muted"
                          }`}
                        >
                          {info.name}
                        </span>
                      </div>
                    </Link>

                    {!isLast && (
                      <div className="separator separator-dashed my-5"></div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    permissions:
      state.loginDetailsReducer.data?.roleAndPermissions?.permissions,
    apps: state.loginDetailsReducer.data?.apps,
    domainDetails: state.getYourDomainReducer.domainDetails,
  };
};

export default connect(mapStateToProps)(MobileDrawer);
