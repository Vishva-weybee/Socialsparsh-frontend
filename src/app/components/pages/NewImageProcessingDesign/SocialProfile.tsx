/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../helpers/relativePath";
import hasPermission from "../../auth/core/hasPermission";
import {
  CONNECT_SOCAIL_MEDIA_ACCOUNT_NEW,
  MY_POSTS_LISTING_NEW,
  SOCIAL_BRAND_INFORMATION_NEW,
  SOCIAL_CATEGORY_LIST,
  SOCIAL_HOME_NEW,
  SOCIAL_SUB_CATEGORY_LIST,
  SOCIAL_TAG_LIST_NEW,
  SOCIAL_TEMPLATE_FIELD_LIST_NEW,
  SOCIAL_TEMPLATE_FRAMES,
  SOCIAL_TEMPLATE_LIST_NEW,
} from "../../../helpers/RoutesConstant";

interface Props {
  permissions: any;
}

const IpProfile: React.FC<Props> = (props: any) => {
  const { permissions, loading } = props;
  const location = useLocation();

  return (
    <div className="card mb-5 mb-xl-10">
      <div className="card-body pt-8 px-9 pb-0">
        {/* <div className="d-flex mb-3 justify-content-between">
           <div className="d-flex flex-wrap col-lg-10">
            <div className="me-7 mb-4">
              <div className="symbol symbol-100px symbol-lg-160px symbol-fixed position-relative">
                <img src="/media/images/company_logo2.jpg" alt="Metornic" />
              </div>
            </div>
            <div className="col-lg-9">
              <div className="d-flex justify-content-between align-items-start flex-wrap mb-2">
                <div className="d-flex flex-column">
                  <div className="d-flex align-items-center mb-2">
                    <div className="text-gray-800 text-hover-primary fs-2 fw-bolder me-1">
                      Company Name
                    </div>
                  </div>
                  {/* <div className='fs-5 text-gray-600'>
                    Operator of a creative studio intended to offer image design, animation, and effects for visual communications. The company's creative studio offers high-rated visuals, special expertise, and experience, and offers services such as visual asset strategy, animation, digital images, visual effects, post-production, and other similar services, enabling clients to get access to video and animation services
                    </div> 
                </div>
              </div>
            </div>
          </div> 
          <div>
            <Link
              to=""
              className="btn btn-sm btn-primary me-3"
              data-bs-toggle="modal"
              data-bs-target="#kt_modal_offer_a_deal"
            >
              Edit Profile
            </Link>
          </div>
        </div> */}

        <div className="d-flex overflow-auto h-55px tabs-container">
          <ul className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap">
            {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_TemplateField_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname ===
                      adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`) &&
                      "active")
                  }
                  to={adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`)}
                >
                  Template
                </Link>
              </li>
            )}
            {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_Category_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname ===
                      adminRelativePath(`${SOCIAL_CATEGORY_LIST}`) && "active")
                  }
                  to={adminRelativePath(`${SOCIAL_CATEGORY_LIST}`)}
                >
                  Category
                </Link>
              </li>
            )}
            {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_SubCategory_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname ===
                      adminRelativePath(`${SOCIAL_SUB_CATEGORY_LIST}`) &&
                      "active")
                  }
                  to={adminRelativePath(`${SOCIAL_SUB_CATEGORY_LIST}`)}
                >
                  Sub Category
                </Link>
              </li>
            )}
            {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_Tag_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname ===
                      adminRelativePath(`${SOCIAL_TAG_LIST_NEW}`) && "active")
                  }
                  to={adminRelativePath(`${SOCIAL_TAG_LIST_NEW}`)}
                >
                  Tag
                </Link>
              </li>
            )}
            {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_TemplateField_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname ===
                      adminRelativePath(`${SOCIAL_TEMPLATE_FIELD_LIST_NEW}`) &&
                      "active")
                  }
                  to={adminRelativePath(`${SOCIAL_TEMPLATE_FIELD_LIST_NEW}`)}
                >
                  Template Field
                </Link>
              </li>
            )}

            {/* {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_ConnectedAccounts_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname === socialRelativePath(`${CONNECT_SOCAIL_MEDIA_ACCOUNT_NEW}`) && "active")
                  }
                  to={socialRelativePath(`${CONNECT_SOCAIL_MEDIA_ACCOUNT_NEW}`)}
                >
                  Connected Accounts
                </Link>
              </li>
            )} */}
            {/* {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_MyPost_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6` +
                    ((location.pathname === socialRelativePath(SOCIAL_HOME_NEW) ||
                      location.pathname === socialRelativePath(`${MY_POSTS_LISTING_NEW}`)) &&
                      "active")
                  }
                  to={socialRelativePath(`${MY_POSTS_LISTING_NEW}`)}
                >
                  My Post
                </Link>
              </li>
            )} */}
            {/* {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_BrandInformation_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname === socialRelativePath(`${SOCIAL_BRAND_INFORMATION_NEW}`) && "active")
                  }
                  to={socialRelativePath(`${SOCIAL_BRAND_INFORMATION_NEW}`)}
                >
                  Brand Information
                </Link>
              </li>
            )} */}
            {hasPermission({
              permissions,
              requiredPermission: "ImageProcessing_Frames_CanView",
            }) && (
              <li className="nav-item profile-tab-width">
                <Link
                  className={
                    `nav-link text-active-primary me-6 ` +
                    (location.pathname ===
                      adminRelativePath(`${SOCIAL_TEMPLATE_FRAMES}`) &&
                      "active")
                  }
                  to={adminRelativePath(`${SOCIAL_TEMPLATE_FRAMES}`)}
                >
                  Frames
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};
const mapStateToProps = (state: any) => {
  return {
    loading: state.loginDetailsReducer.loading,
    error: state.loginDetailsReducer.error,
    permissions:
      state.loginDetailsReducer.data?.roleAndPermissions?.permissions,
  };
};

export default connect(mapStateToProps)(IpProfile);
