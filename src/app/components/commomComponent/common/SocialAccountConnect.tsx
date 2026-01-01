import { postToReactNative, showToastMessageSuccess } from '@src/app/helpers/helperFunction';
import React from 'react'
import { useParams } from 'react-router-dom';
import { getAuth, getRole } from '../../auth';
import { useLinkedIn } from 'react-linkedin-login-oauth2';
import { useGoogleLogin } from '@react-oauth/google';
import { linkUserGoogleAccounts, LinkUserYouTubeChannel } from '@src/app/services/user/account';
import { showToastErrorMessage } from '../../pages/card/helper';
import FacebookLogin, {  ReactFacebookFailureResponse, ReactFacebookLoginInfo} from "react-facebook-login";
import { toAbsoluteUrl } from '@src/_metronic/helpers';
import ConnectTwitter from './ConnectTwitter';
import axios from 'axios';
import { FACEBOOK_PAGE_AND_TOKEN, LINKEDIN_TOKEN } from '../../auth/core/_requests';
import { getConnectAccount } from '@src/app/reducers/socialReducers/connectAccount/connectAccountAction';
import { useAppDispatch } from '@src/app/hooks/hook';

interface props {
    setShowEdit?: Function;
  }

const ConnectIcon = ({
    icon,
    name,
    onClick,
  }: {
    icon: string;
    name: string;
    onClick?: Function;
  }) => {
    return (
      <div
        className="btn btn-flex btn-outline btn-text-gray-700 btn-active-color-primary bg-state-light flex-center text-nowrap w-100 d-flex justify-content-start align-items-center gap-5"
        onClick={() => onClick && onClick()}
      >
        <div className="symbol symbol-25px bg-light p-2">
            <img alt="Logo" src={toAbsoluteUrl(icon)} className="h-25px" />
        </div>
        {name}
      </div>
    );
  };

const SocialAccountConnect = ({setShowEdit} : props) => {
    const { id } = useParams();
    const [isLoading, setIsLoading] = React.useState(false);
    const dispatch = useAppDispatch();

    const getAccountDetail = () => {
        id && !(localStorage.getItem("role") === "User")
          ? dispatch(getConnectAccount(id))
          : dispatch(getConnectAccount());
      };


    async function addData({ accessToken, userID, rememberMe }: any) {
        setIsLoading(true);
        return axios
          .post(FACEBOOK_PAGE_AND_TOKEN, {
            accessToken,
            userID,
            rememberMe,
          })
          .then((res: any) => {
            if (res.data.success === true) {
              getAccountDetail();
              showToastMessageSuccess(res.data.message);
            } else {
              showToastErrorMessage(res.data.message);
            }
          })
          .finally(() => setIsLoading(false));
      }

    async function addLinkInData(accessToken: string) {
        setIsLoading(true);
        return axios
            .post(LINKEDIN_TOKEN, {
                accessToken,
                redirect_uri: `${window.location.origin}/profile/linkedin`,
            })
            .then((res: any) => {
                if (res.data.success === false) {
                    showToastErrorMessage(res.data.message);
                } else {
                    showToastMessageSuccess(res.data.message);
                    getAccountDetail();
                }
            })
            .finally(() => setIsLoading(false));
    }

    const { linkedInLogin } = useLinkedIn({
        clientId: import.meta.env.VITE_REACT_APP_LINKEDIN_CLIENT_ID,
        redirectUri: `${window.location.origin}/profile/linkedin`,
        onSuccess: async (code) => {
            await addLinkInData(code);
        },
        onError: (error) => { },
        scope:
            "r_liteprofile r_basicprofile email w_member_social profile openid r_emailaddress rw_organization_admin r_organization_admin w_member_social w_organization_social r_organization_social",
    });

    const login = useGoogleLogin({
        scope:
          "https://www.googleapis.com/auth/business.manage email profile openid https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
    
        onSuccess: (codeResponse) => {
          linkUserGoogleAccounts(codeResponse.code)
            .then((res) =>
              res.data.success === false
                ? showToastErrorMessage(res.data.message)       
                : showToastMessageSuccess(res.data.message)
            )
            .catch((e) => {
              showToastErrorMessage("Something went wrong");
            })
            .finally(() => {
              getAccountDetail();
              setIsLoading(false);
            });
        },
        flow: "auth-code",
      });

      const YouTubeLogin = useGoogleLogin({
          scope:
            "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/youtube.upload",
          select_account: true,
          onSuccess: (codeResponse) => {
            LinkUserYouTubeChannel(codeResponse.code)
              .then((res) =>
                res.data.success === false
                  ? showToastErrorMessage(res.data.message)
                  : showToastMessageSuccess(res.data.message)
              )
              .catch((e) => {
                showToastErrorMessage("Something went wrong");
              })
              .finally(() => {
                getAccountDetail();
                setIsLoading(false);
              });
          },
          flow: "auth-code",
        });

    const platforms = [
        {
            icon: "/media/svg/brand-logos/facebook.svg",
            name: "Facebook / Instagram",
            onClick: "",
        },

        {
            icon: "/media/svg/brand-logos/X.svg",
            name: "X (Twitter)",
            onClick: () =>
                postToReactNative({ auth: "TwitterLogin", token: getAuth(), role: getRole() }),
        },
        {
            icon: "/media/svg/brand-logos/linkedin.svg",
            name: "Linkedin",
            onClick: () => {
                setShowEdit && setShowEdit(false);
                if (window?.isNative) {
                    postToReactNative({
                        auth: "LinkedInLogin",
                        token: getAuth(),
                        role: getRole()
                    });
                } else {
                    linkedInLogin();
                }
            },
        },
        {
            icon: "/media/svg/brand-logos/google.svg",
            name: "Google Business",
            onClick: () => {
                setShowEdit && setShowEdit(false);
                if (window?.isNative) {
                    postToReactNative({
                        auth: "GoogleLogin",
                        token: getAuth(),
                        role: getRole()
                    });
                } else {
                    login();
                }
            },
        },
        {
            icon: "/media/svg/brand-logos/youtube.svg",
            name: "YouTube",
            onClick: () => {
                setShowEdit && setShowEdit(false);
                if (window?.isNative) {
                    postToReactNative({
                        auth: "YouTubeLogin",
                        token: getAuth(),
                        role: getRole()
                    });
                } else {
                    YouTubeLogin();
                }
            },
        }
    ];

    return (
        <div
            className={`card mt-5 ${id ? "mb-10" : ""}`}
            id="kt_profile_details_view"
        >
            <div className="card-header align-items-center p-5 ">
                <div className="card-title m-0">
                    <h3 className="fw-bold m-0"> Connect New Social Account </h3>
                </div>
            </div>

            <div className="card-body p-5">
                    <div className="row">
                        {
                            platforms.map(
                                (
                                    platform: { icon: string; name: string; onClick: any },
                                    index: number
                                ) => {
                                    switch (platform.name) {
                                        case "Facebook / Instagram":
                                            return (
                                                <div
                                                    className="col-12 col-sm-6 col-xl-4 mb-6"
                                                    key={index}
                                                >
                                                    <div className="position-relative">
                                                        <FacebookLogin
                                                            appId={import.meta.env.VITE_FACEBOOK_APP_ID}
                                                            scope="public_profile,email,pages_show_list,pages_manage_posts,instagram_content_publish,instagram_basic,business_management"
                                                            callback={(
                                                                userInfo:
                                                                    | ReactFacebookLoginInfo
                                                                    | ReactFacebookFailureResponse
                                                            ) => {
                                                                if ("accessToken" in userInfo) {
                                                                    addData({
                                                                        ...userInfo,
                                                                        rememberMe: false,
                                                                    });
                                                                }
                                                            }}
                                                            onClick={(e) => {
                                                                setShowEdit && setShowEdit(false);
                                                                if (window?.isNative) {
                                                                    e.preventDefault();
                                                                    postToReactNative({
                                                                        auth: "FacebookLogin",
                                                                        token: getAuth(),
                                                                        role: getRole()
                                                                    });
                                                                }
                                                            }}
                                                            disableMobileRedirect={true}
                                                            version="19.0"
                                                            cssClass="btn btn-flex btn-outline btn-text-gray-700 btn-active-color-primary bg-state-light flex-center text-nowrap w-100 d-flex justify-content-start align-items-center gap-5"
                                                            textButton=""
                                                            icon={
                                                                <div className="d-flex align-items-center w-100 gap-5">
                                                                    <div className="d-flex align-items-center gap-2">
                                                                        <div className='symbol symbol-25px bg-light p-2'>
                                                                            <img
                                                                                alt="Facebook Logo"
                                                                                src={toAbsoluteUrl(platform.icon)}
                                                                                className=""
                                                                            />
                                                                        </div>
                                                                        <span>Facebook</span>
                                                                    </div>
                                                                    <span>|</span>
                                                                    <div className="d-flex align-items-center gap-2">
                                                                        <div className='symbol symbol-25px bg-light p-2'>
                                                                            <img
                                                                                alt="Instagram Logo"
                                                                                src={toAbsoluteUrl("/media/svg/brand-logos/instagram.svg")}
                                                                                className=""
                                                                            />
                                                                        </div>
                                                                        <span>Instagram</span>
                                                                    </div>
                                                                </div>
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            );

                                        case "X (Twitter)":
                                            return (
                                                <div
                                                    className="col-12 col-sm-6 col-xl-4 mb-6"
                                                    key={index}
                                                    onClick={()=> setShowEdit && setShowEdit(false)}
                                                >
                                                    <ConnectTwitter
                                                        callback={()=> {}}
                                                        {...platform}
                                                    />
                                                </div>
                                            );
                                            break;
                                        default:
                                            return (
                                                <div
                                                    className="col-12 col-sm-6 col-xl-4 mb-6"
                                                    key={index}
                                                >
                                                    <ConnectIcon key={index} {...platform} />
                                                </div>
                                            );
                                    }
                                }
                            )}
                </div>
            </div>
        </div>
    )
}

export default SocialAccountConnect


