import { appsNotification } from "@src/app/helpers/variables/notifications";
import { Fragment } from "react";
import { connect } from "react-redux";
import { initialProps } from "./Notifications";

interface props {
  settings: any;
}
const NotificationSettings = ({ settings }: props) => {
  return (
    <>
      {appsNotification.map((item, i) => {
        if (
          settings?.data &&
          settings?.data[item.checked as keyof initialProps] !== null
        ) {
          return (
            <Fragment key={i}>
              <div className="d-flex flex-stack h-50px">
                <div className="d-flex w-sm-25 align-items-center">
                  <img
                    src={`/media/appIcons/${item.app}.svg`}
                    className="w-30px me-3"
                    alt={`${item.app}`}
                  />

                  <div className="d-flex flex-column">
                    <span className="fs-5 text-gray-900 text-hover-primary fw-bold">
                      {item.title}
                    </span>
                    {
                      <div className="fs-6 fw-semibold text-gray-500 d-sm-none d-block">
                        {settings?.data && settings?.data[item?.number]}
                      </div>
                    }
                  </div>
                </div>
                <div className="fs-6 fw-semibold text-gray-500 d-sm-block d-none">
                  {settings?.data && settings?.data[item?.number]}
                </div>
                <div className="d-flex justify-content-center w-35px">
                  <i
                    className={`fa-solid fs-2x fa-bell${
                      settings?.data && settings?.data[item?.checked]
                        ? ""
                        : "-slash"
                    }`}
                  />
                </div>
              </div>
              <div className="separator separator-dashed my-5"></div>
            </Fragment>
          );
        }
      })}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    settings: state.notificationReducer.settings,
    loading: state.notificationReducer.loading,
    updating: state.notificationReducer.updating,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(NotificationSettings);
