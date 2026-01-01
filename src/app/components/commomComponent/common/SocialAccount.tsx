import { KTSVG, toAbsoluteUrl } from "@src/_metronic/helpers";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { getConnectAccount } from "@src/app/reducers/socialReducers/connectAccount/connectAccountAction";
import { Fragment, useEffect, useState } from "react";
import { PlatformBox } from "../../pages/social/userPanelTemplate/addPost/screen3/PlatformBox";
import Loader from "./Loader";
import { useWindowSize } from "@src/_helpers/useWindowSize";
import { useParams } from "react-router-dom";

declare global {
  interface Window {
    FB: any;
  }
}
type IAccounts = {
  socialPlatformId: number;
  firstName?: string;
  lastName?: string;
  pageName?: string;
  userName?: string;
  title?: string;
  socialPlatform?: string;
  localizedName?: string;
  channelName?: string;
};
type SocialAccountProps = {
  selectable?: boolean;
  onSelectionChange?: Function;
  allowConnect?: boolean;
  deletable?: boolean;
  onDeleteFunc?: Function;
  isWebUpdate?: boolean;
  isVideo?: boolean;
  mediaCount?: number;
  mediaDuration?: number;
};
const images: { [x: number]: string } = {
  1: "/media/svg/brand-logos/facebook.svg",
  2: "/media/svg/brand-logos/instagram.svg",
  3: "/media/svg/brand-logos/X.svg",
  4: "/media/svg/brand-logos/linkedin.svg",
  5: "/media/svg/brand-logos/web.svg",
  6: "/media/svg/brand-logos/google.svg",
  7: "/media/svg/brand-logos/youtube.svg"
};

const SocialAccount = ({
  selectable,
  onSelectionChange,
  allowConnect,
  deletable,
  onDeleteFunc,
  isWebUpdate = false,
  isVideo,
  mediaCount,
  mediaDuration
}: SocialAccountProps) => {
  let { id } = useParams();
  const dispatch = useAppDispatch();
  const { loading, accountDetail } = useAppSelector(
    (state) => state.connectAccountReducer
  );
  const { isMobile } = useWindowSize();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<IAccounts[]>([]);
  useEffect(() => {
    if (loading === false) {
      setIsLoading(false);
    }
  }, [loading]);

  const getAccountDetail = () => {
    id && !(localStorage.getItem("role") === "User")
      ? dispatch(getConnectAccount(id))
      : dispatch(getConnectAccount());
  };
  useEffect(() => {
    getAccountDetail();
  }, []);

  useEffect(() => {
    if (accountDetail?.data) {
      setSelectedPlatform([
        ...accountDetail?.data?.facebookPages,
        ...accountDetail?.data?.instragramList,
        ...accountDetail?.data?.linkedInList,
        ...accountDetail?.data?.twitterList,
        ...accountDetail?.data?.googleLocationsList,
        ...accountDetail?.data?.webAccount,
        ...accountDetail?.data?.youTubeChannels
      ]);
    }
  }, [accountDetail]);

  const handleCheckboxChange = (e: any, data: IAccounts) => {
    if (selectedPlatform?.includes(data)) {
      // if (selectedPlatform.find((item) => item.socialPlatform == "WEB")) {
      setSelectedPlatform((prev) => prev.filter((item) => item !== data));
      // }
    } else {
      setSelectedPlatform((prev) => [...prev, data]);
    }
  };
  useEffect(() => {
    onSelectionChange && onSelectionChange(selectedPlatform);
  }, [selectedPlatform]);

  if (isLoading || loading) {
    // check is mobile device
    if (isMobile) {
      return <Loader fullScreen />;
    } else {
      return <Loader />;
    }
  }

  const accounts: IAccounts[] = [];
  for (const key in accountDetail?.data) {
    if (Object.prototype.hasOwnProperty.call(accountDetail?.data, key)) {
      const element = accountDetail?.data[key];
      accounts.push(...element);
    }
  }

  return (
    <div className={accounts.length === 0 ? "card-body" : ""}>
      {selectable ? (
        <div className="mt-3 d-flex justify-content-start flex-wrap">
          {accounts.map((data: any, index: any) => {
            if (isVideo) {
              if(mediaDuration!=null && data.socialPlatformId === 3 && mediaDuration > 140){ // twitter Video duration 140 sec validation
                return null;
              }
              if (data.socialPlatformId !== 6) {
                return (
                  <Fragment key={index}>
                    <PlatformBox
                      isChecked={selectedPlatform?.includes(data)}
                      handleChange={(e: any, data: any) => {
                        if (
                          data.socialPlatform !== "WEB" ||
                          isWebUpdate !== true
                        ) {
                          handleCheckboxChange(e, data);
                        }
                      }}
                      data={data}
                    />
                  </Fragment>
                );
              }
            } else {
              if (mediaCount!=null && (data.socialPlatformId === 6 || data.socialPlatformId === 5) && mediaCount > 1) {
                return null; 
              }else if ( mediaCount!=null && data.socialPlatformId === 3 && mediaCount > 4) { 
                return null;
              }else if(mediaCount!=0 && data.socialPlatformId ===7){
                return null;
              }
              else{
                return (
                  <Fragment key={index}>
                    <PlatformBox
                      isChecked={selectedPlatform?.includes(data)}
                      handleChange={(e: any, data: any) => {
                        if (
                          data.socialPlatform !== "WEB" ||
                          isWebUpdate !== true
                        ) {
                          handleCheckboxChange(e, data);
                        }
                      }}
                      data={data}
                    />
                  </Fragment>
                );
              }
            }
          })}
        </div>
      ) : (
        <>
          {deletable && onDeleteFunc ? (
            <div className="row">
              {accounts.map((item: IAccounts, index: number) => {
                if (item.socialPlatformId == 5) {
                  return null;
                }
                return (
                  <div className="col-sm-6 col-xl-4 mb-4" key={index}>
                    <div className="d-flex justify-content-between align-items-center  gap-5 border rounded p-3">
                      <div>
                        <div className="symbol symbol-25px bg-light p-2 me-6">
                          <img
                            src={images[item.socialPlatformId]}
                            alt="image"
                          />
                        </div>
                        <span className="fs-5 fw-semibold text-gray-600 text-break">
                          {item?.socialPlatformId === 1 && item.pageName}
                          {[2, 3].includes(item?.socialPlatformId) &&
                            item.userName}
                          {item?.socialPlatformId === 4 && item?.localizedName}
                          {item.socialPlatformId === 5 &&
                            item.socialPlatform == "WEB" &&
                            "Website"}
                          {item?.socialPlatformId === 6 && item.title}
                          {item?.socialPlatformId === 7 && item.channelName}
                        </span>
                      </div>
                      <div onClick={() => onDeleteFunc(item)}>
                        <KTSVG
                          path="/media/icons/duotune/general/gen040.svg"
                          className={`svg-icon-muted svg-icon-2hx`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="row">
              {accounts.map((item: IAccounts, index: number) => {
                 if (item.socialPlatformId == 5) {
                  return null;
                }
                return ( <div className="col-sm-6 col-xl-4 mb-6" key={index}>
                  <div className="d-flex justify-content-start align-items-center  gap-5 border rounded p-3">
                    <div className="symbol symbol-25px bg-light p-2">
                      <img src={images[item.socialPlatformId]} alt="image" />
                    </div>
                    <span className="fs-5 fw-semibold text-gray-600 text-break">
                      {item?.socialPlatformId === 1 && item.pageName}
                      {[2, 3].includes(item?.socialPlatformId) && item.userName}
                      {item?.socialPlatformId === 4 && item?.localizedName}
                      {item.socialPlatformId === 5 &&
                        item.socialPlatform == "WEB" &&
                        "Website"}
                      {item?.socialPlatformId === 6 && item.title}
                      {item?.socialPlatformId === 7 && item.channelName}
                    </span>
                  </div>
                </div>
              )})}
            </div>
          )}
        </>
      )}

    </div>
  );
};

export default SocialAccount;
