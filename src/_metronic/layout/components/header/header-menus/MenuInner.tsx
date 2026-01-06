import { lazy, useEffect, useState } from "react";
import { connect } from "react-redux";
import { MenuItem } from "./MenuItem";
import {
  cmsRelativePath,
  socialRelativePath,
  whatsAppRelativePath,
} from "@helpers/relativePath";
import { getCurrentAppName, useScreenWidth } from "@helpers/helperFunction";
import {
  IMAGE_PROCESSING,
  WEBSITE_CMS,
  WHATSAPP,
} from "@helpers/GlobalConstants";
import {
  ADD_UPDATE,
  CMS_ANALYTICS,
  CMS_LATEST_UPDATES,
  CMS_MANAGE_CONTENT,
  CMS_PUBLISH_WEBSITE,
  INSIGHTS,
  MESSAGE_TEMPLATE,
  SOCIAL_CREATE_FRAMES,
  SOCIAL_TEMPLATE_UI,
  SOCIAL_VIEW_FRAMES,
  SOCIAL_VIEW_POST,
  WHATSAPP_CAMPAIGN,
  WHATSAPP_CONTACTS,
  WHATSAPP_CONTACT_MESSAGES,
  WHATSAPP_GROUP,
} from "@helpers/RoutesConstant";
import { useLocation } from "react-router-dom";
import { KTSVG } from "../../../../helpers";
import { getYourDomainAction } from "@src/app/reducers/cmsReducers/domainDetails/domainAction";
const AlertModal = lazy(
  () => import("@components/commomComponent/common/Modals/AlertModal")
);

interface Props {
  permissions: any;
  allowPublish: any;
  details: any;
  getYourDomain: Function;
  domainDetails: any;
  tempDetails: any;
}

const MenuInner = ({
  permissions,
  allowPublish,
  details,
  getYourDomain,
  domainDetails,
  tempDetails,
}: Props) => {
  const location = useLocation();
  const screenWidth = useScreenWidth();
  const [isAlertModal, setIsAlertModal] = useState<boolean>(false);
  const cancelAlert = () => setIsAlertModal(false);

  useEffect(() => {
    if (location.pathname.includes("/web/")) {
      getYourDomain(() => {});
    }
  }, []);

  return (
    <>
      {screenWidth > 992 && permissions?.roleName === "User" && (
        <>
          {getCurrentAppName(location)?.name === IMAGE_PROCESSING && (
            <>
              <MenuItem
                title="Home"
                to={socialRelativePath(SOCIAL_TEMPLATE_UI)}
                icon="/media/icons/duotune/general/gen001.svg"
                tab={SOCIAL_TEMPLATE_UI}
              />
              <MenuItem
                title="My Posts"
                to={`${socialRelativePath(SOCIAL_VIEW_POST)}?PageNumber=1`}
                icon="/media/icons/duotune/general/gen025.svg"
                tab={
                  location.pathname.includes(ADD_UPDATE)
                    ? ADD_UPDATE
                    : SOCIAL_VIEW_POST
                }
              />
              <MenuItem
                title="Frames"
                to={`${socialRelativePath(SOCIAL_VIEW_FRAMES)}?PageNumber=1`}
                icon="/media/icons/duotune/art/art006.svg"
                tab={
                  location.pathname.includes(SOCIAL_CREATE_FRAMES)
                    ? SOCIAL_CREATE_FRAMES
                    : SOCIAL_VIEW_FRAMES
                }
              />
            </>
          )}
          {getCurrentAppName(location)?.name === WEBSITE_CMS &&
            domainDetails && (
              <>
                {domainDetails && domainDetails.isHosted && (
                  <>
                    <MenuItem
                      title="Analytics"
                      to={cmsRelativePath(`${CMS_ANALYTICS}`)}
                      icon="/media/icons/duotune/general/gen019.svg"
                      tab={CMS_ANALYTICS}
                    />
                    <MenuItem
                      title="My Updates"
                      to={`${cmsRelativePath(CMS_LATEST_UPDATES)}?PageNumber=1`}
                      icon="/media/icons/duotune/abstract/abs023.svg"
                      tab={CMS_LATEST_UPDATES}
                    />
                  </>
                )}

                <MenuItem
                  title="Manage Content"
                  to={cmsRelativePath(
                    `${CMS_MANAGE_CONTENT}/${
                      tempDetails?.defaultTemplate
                        ? tempDetails?.defaultTemplate
                        : details?.webInfo?.defaultTemplate
                    }`
                  )}
                  tab={CMS_MANAGE_CONTENT}
                  icon="/media/icons/duotune/general/gen005.svg"
                />

                {allowPublish?.data?.allowPublish ||
                details?.webInfo?.allowPublish ? (
                  <MenuItem
                    title="Publish Website"
                    to={cmsRelativePath(
                      `${CMS_PUBLISH_WEBSITE}/${
                        tempDetails?.defaultTemplate
                          ? tempDetails?.defaultTemplate
                          : details?.webInfo?.defaultTemplate
                      }`
                    )}
                    tab={CMS_PUBLISH_WEBSITE}
                    icon="/media/icons/duotune/maps/map004.svg"
                  />
                ) : (
                  <div
                    className="menu-item me-lg-1"
                    onClick={() => setIsAlertModal(true)}
                  >
                    <p className="fs-sm-5 menu-link px-3 py-3 mb-0 bg-hover-opacity-0">
                      <span className="menu-icon">
                        <KTSVG
                          path="/media/icons/duotune/maps/map004.svg"
                          className="svg-icon-2"
                        />
                      </span>
                      <span className="menu-title">Publish Website</span>
                    </p>
                  </div>
                )}
              </>
            )}
          {getCurrentAppName(location)?.name === WHATSAPP && (
            <>
              <MenuItem
                title="Insights"
                to={whatsAppRelativePath(INSIGHTS)}
                icon="/media/icons/duotune/graphs/gra006.svg"
                tab={INSIGHTS}
              />
              <MenuItem
                title="Templates"
                to={whatsAppRelativePath(MESSAGE_TEMPLATE)}
                icon="/media/icons/duotune/layouts/lay001.svg"
                tab={MESSAGE_TEMPLATE}
              />
              {/* <MenuItem
                title="Contacts"
                to={`${whatsAppRelativePath(WHATSAPP_CONTACTS)}`}
                icon="/media/icons/duotune/communication/com005.svg"
                tab={location.pathname.includes(WHATSAPP_CONTACT_MESSAGES) ? WHATSAPP_CONTACT_MESSAGES : WHATSAPP_CONTACTS}
              /> */}
              <MenuItem
                title="Campaigns"
                to={`${whatsAppRelativePath(WHATSAPP_CAMPAIGN)}`}
                icon="/media/icons/duotune/communication/com007.svg"
                tab={
                  !location.pathname.includes(WHATSAPP_CONTACT_MESSAGES)
                    ? WHATSAPP_CAMPAIGN
                    : ""
                }
              />
            </>
          )}

          {/* Add this block for CRM */}
          {getCurrentAppName(location)?.name === "CRM" && (
            <>
              <MenuItem
                title="Insights"
                to="/crm/insights"
                icon="/media/icons/duotune/graphs/gra006.svg"
                tab="dashboard"
              />
              <MenuItem
                title="Inquiry"
                to="/crm/inquiry"
                icon="/media/icons/duotune/communication/com006.svg"
                tab="inquiry"
              />
              <MenuItem
                title="Follow Up"
                to="/crm/follow-up"
                icon="/media/icons/duotune/general/gen014.svg"
                tab="followup"
              />
              <MenuItem
                title="Invoice"
                to="/crm/invoice"
                icon="/media/icons/duotune/finance/fin002.svg"
                tab="invoice"
              />
            </>
          )}
        </>
      )}

      <AlertModal
        alertType=""
        alertTitle=""
        alertBody="Enter data for required fields in Manage Content section"
        confirmBtn="Ok"
        confirmFun={cancelAlert}
        show={isAlertModal}
        onHide={cancelAlert}
      />
    </>
  );
};
const mapStateToProps = (state: any) => {
  return {
    permissions: state.loginDetailsReducer.data?.roleAndPermissions,
    allowPublish: state.getDetailsReducer,
    details: state.loginDetailsReducer.data,

    domainDetails: state.getYourDomainReducer.domainDetails,
    tempDetails: state.getDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getYourDomain: () => dispatch(getYourDomainAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MenuInner);
