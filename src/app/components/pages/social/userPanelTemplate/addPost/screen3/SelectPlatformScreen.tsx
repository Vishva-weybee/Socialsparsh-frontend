import React, { Fragment, lazy, useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  getObjectFromLocalStorage,
  useScreenWidth,
} from "../../../../../../helpers/helperFunction";
import { getConnectAccount } from "../../../../../../reducers/socialReducers/connectAccount/connectAccountAction";
import { storeFormValues } from "../../../../../../reducers/socialReducers/addPost/selectedPlatformAction";
import { postOptions } from "../../../../../../helpers/globalVariables";
import _ from "lodash";
import { loginDetails } from "../../../../../../reducers/authReducer/Login/loginAction";
import { GoogleOAuthProvider } from "@react-oauth/google";
import SocialAccount from "@src/app/components/commomComponent/common/SocialAccount";
import TempImg from "../TempImg";

// import Step2 from ;

interface Props {
  getAccountDetail: Function;
  setSelectedPlatformPro: Function;
  selectedPlatformPro: any;
  postMode: any;
  setPostMode: Function;
  postDate: any;
  setPostDate: any;
  postTime: any;
  getLoginDetails: Function;
  scheduledDateString?: string;
  connectedAccount: any;
}
const SelectPlatformScreen = ({
  getAccountDetail,
  selectedPlatformPro,
  setSelectedPlatformPro,
  postMode,
  setPostMode,
  postDate,
  setPostDate,
  postTime,
  getLoginDetails,
  scheduledDateString,
  connectedAccount,
}: Props) => {
  const screenWidth = useScreenWidth();
  const postData = getObjectFromLocalStorage("postData");
  const storedPostMode = getObjectFromLocalStorage("postMode");
  const postCaption = postData?.editedCaption;
  const connectAccountList = connectedAccount?.accountDetail?.data;

  useEffect(() => {
    // getAccountDetail();
    setPostMode(_.isEmpty(storedPostMode) ? postOptions[0] : storedPostMode);
  }, []);

  // useEffect(() => {
  //   if (connectAccountList) {
  //     // setSelectedPlatformPro([
  //     //   ...connectAccountList?.facebookPages,
  //     //   ...connectAccountList?.instragramList,
  //     //   ...connectAccountList?.linkedInList,
  //     //   ...connectAccountList?.twitterList,
  //     //   ...connectAccountList?.googleLocationsList,
  //     //   ...connectAccountList?.webAccount,
  //     // ]);
  //     // setIsLoading(false);
  //   }
  // }, [connectAccountList]);

  // const handleCheckboxChange = (
  //   event: React.ChangeEvent<HTMLInputElement>,
  //   data: any
  // ) => {
  //   if (event.target.checked) {
  //     setSelectedPlatformPro([...selectedPlatformPro, data]);
  //   } else {
  //     const updatedSelectedPlatformPro = selectedPlatformPro.filter(
  //       (item: any) => item !== data
  //     );
  //     setSelectedPlatformPro(updatedSelectedPlatformPro);
  //   }
  // };

  const onSetDate = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setPostDate(new Date(event.target.value));
  };

  //extracting all actounts from nested objects to store in simple array
  type IAccounts = {
    socialPlatformId: number;
    firstName?: string;
    lastName?: string;
    pageName?: string;
    userName?: string;
  };
  const accounts: IAccounts[] = [];
  for (const key in connectAccountList) {
    if (Object.prototype.hasOwnProperty.call(connectAccountList, key)) {
      const element = connectAccountList[key];
      accounts.push(...element);
    }
  }
  const Google_ID = import.meta.env.VITE_REACT_APP_GOOGLE_ID;
  return (
    <>
      <div className="container-xxl p-0">
        <div className=" gap-md-5 gap-sm-4 gap-2 selectplatform-wrapper">
          <div className="sp-img-desktop bg-white rounded p-md-5 p-0 selectplatform-img-wrapper">
            <div className="position-relative">
              <TempImg />
              <img
                draggable="false"
                alt="img"
                src={postData?.frameImage}
                decoding="async"
                data-nimg="fill"
                className="frame-images"
                style={{ zIndex: "1" }}
              />
            </div>
          </div>
          <div className="selectplatform-platform-wrapper d-flex justify-content-center flex-column gap-3 gap-md-5 pb-3">
            <div className="bg-light">
              <div className="card">
                <div className="card-body p-3 p-md-5">
                  <h5 className="card-title">
                    <div className="d-flex justify-content-between align-items-center flex-wrap-reverse">
                      <div className="d-flex justify-content-start align-items-center">
                        <span className="pe-1">
                          <img
                            src="/media/others/selectedimg.png"
                            style={{ height: "25px", width: "25px" }}
                            alt="img"
                          ></img>
                        </span>
                        <span className="text5 fw-semibold mx-2">
                          Select Platforms
                        </span>
                      </div>
                      {postDate && postMode?.id === 102 && (
                        <div className="d-flex justify-content-between align-items-center mx-2 py-sm-0 py-2">
                          <span className="text-primary schedule-string  fw-semibold">
                            {scheduledDateString !== "" &&
                              "Scheduling " + scheduledDateString}
                          </span>
                        </div>
                      )}
                    </div>
                  </h5>
                  <GoogleOAuthProvider clientId={Google_ID}>
                    <SocialAccount
                      onSelectionChange={(data: IAccounts[]) => {
                        setSelectedPlatformPro(data);
                      }}
                      selectable
                      // allowConnect
                    />
                  </GoogleOAuthProvider>
                </div>
              </div>
            </div>
            <div className="sp-img-mobile bg-white rounded p-md-5 p-0 selectplatform-img-wrapper  overflow-hidden">
              <div className="position-relative">
                <TempImg />
                {/* <img
                  className="first-image"
                  src={postData?.templateImage}
                  alt="img"
                /> */}
                <img
                  draggable="false"
                  alt="img"
                  src={postData?.frameImage}
                  decoding="async"
                  data-nimg="fill"
                  className="frame-images"
                  style={{ zIndex: "1" }}
                />
              </div>
            </div>
            <div className="post-content-desktop">
              <div className="d-flex justify-content-center card p-3 p-md-5">
                {/* {!postCaption && <Loader />} */}
                {postCaption && (
                  <span
                    className={
                      screenWidth < 768 ? "card-text text5" : "card-text text5"
                    }
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {postCaption}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* </form>  */}
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    selectedAccounts: state.selectedPlatformReducer,
    storedCaption: state.captionReducer?.formValues,
    connectedAccount: state.connectAccountReducer,
    // userId: state.loginDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAccountDetail: () => dispatch(getConnectAccount()),
    setSelectedAccountsDispatch: (values: any) =>
      dispatch(storeFormValues(values)),
    getLoginDetails: () => dispatch(loginDetails()),
  };
};

const connectComponent = connect(
  mapStateToProps,
  mapDispatchToProps
)(SelectPlatformScreen);
export default connectComponent;
