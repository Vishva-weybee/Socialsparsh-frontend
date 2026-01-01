import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getConnectAccount } from "../../../reducers/socialReducers/connectAccount/connectAccountAction";
import { useParams } from "react-router-dom";
import { useScreenWidth } from "../../../helpers/helperFunction";
import { GoogleOAuthProvider } from "@react-oauth/google";
import SocialAccount from "../../commomComponent/common/SocialAccount";
import DeleteMediaAccount from "./components/DeleteAccount/DeleteMediaAccount";
import SocialAccountConnect from "../../commomComponent/common/SocialAccountConnect";
import { KTSVG } from "@src/_metronic/helpers/components/KTSVG";

interface Props {
  getAccountDetail: Function;
  accountDetail: any;
  loading: boolean;
}

const ProfileConnectedAccounts = ({
  getAccountDetail,
  accountDetail,
  loading,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const screenWidth = useScreenWidth();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getAccountDetail(id);
    } else {
      getAccountDetail();
    }
  }, [id]);

  const popUpHandle = () => {
    setOpen(!open);
  };

  type IAccounts = {
    socialPlatformId: number;
    firstName?: string;
    lastName?: string;
    pageName?: string;
    userName?: string;
    title?: string;
    socialPlatform?: string;
    localizedName?: string;
  };

  const accounts: IAccounts[] = [];
  for (const key in accountDetail?.data) {
    if (Object.prototype.hasOwnProperty.call(accountDetail?.data, key)) {
      const element = accountDetail?.data[key];
      accounts.push(...element);
    }
  }

  const Google_ID = import.meta.env.VITE_REACT_APP_GOOGLE_ID;

  const showManageAcc = (accounts: any) => {
    if (
      accounts?.facebookPages.length ||
      accounts?.googleLocationsList.length ||
      accounts?.instragramList.length ||
      accounts?.linkedInList.length ||
      accounts?.twitterList.length ||
      accounts?.youTubeChannels.length
    ) {
      return true;
    }
    return false;
  };

  return (
      <GoogleOAuthProvider clientId={Google_ID}>
        <div
          className={`card mt-0 mt-sm-5 ${id ? "mb-10" : ""}`}
          id="kt_profile_details_view"
        >
          <div className="card-header align-items-center px-5">
            <div className="card-title m-0">
              <h3 className="fw-bold m-0">Connected Accounts</h3>
            </div>

            {!showEdit && !loading && showManageAcc(accountDetail.data) && (
              <div className="btn btn-primary" onClick={() => setShowEdit(true)}>
              Edit 
            </div>
            )}

            {/* {!id && (
              <div className="">
                <button
                  className="btn btn-primary"
                  data-kt-menu-trigger="{default: 'click', lg: 'hover'}"
                  data-kt-menu-attach="parent"
                  data-kt-menu-placement="bottom-end"
                >
                  Connect
                </button>

                <div
                  className="menu menu-sub menu-sub-dropdown menu-column w-100 w-sm-350px"
                  data-kt-menu="true"
                >
                  <div className="card">
                    <ConnectAccount
                      open={open}
                      setOpen={setOpen}
                      getAccountDetail={getAccountDetail}
                    />
                  </div>
                </div>
              </div>
            )} */}
          </div>
          {!showEdit ? (
            <div className="card-body p-5">
              <SocialAccount allowConnect />
            </div>
          ) : (
            <DeleteMediaAccount setShowEdit={setShowEdit} />
          )}
        </div>
            <SocialAccountConnect setShowEdit={setShowEdit}/>
        <div
          className={`pop-up-overlay ${!open && "hidden"}`}
          onClick={popUpHandle}
        ></div>
      </GoogleOAuthProvider>
  );
};

const mapStateToProps = (state: any) => {
  return {
    accountDetail: state.connectAccountReducer.accountDetail,
    loading: state.connectAccountReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAccountDetail: (id?: any) => dispatch(getConnectAccount(id && id)),
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ProfileConnectedAccounts);
