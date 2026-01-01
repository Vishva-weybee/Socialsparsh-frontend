import React from "react";
import { useAuth } from "../../auth";
import TwitterLogin from "react-twitter-auth";
import { showToastErrorMessage } from "../../pages/card/helper";
import { SOCIAL_API_URL_SOCIAL_CHANNELS } from "../../../helpers/config";
import { toAbsoluteUrl } from "@src/_metronic/helpers";

type Props = {
  callback: Function;
  icon: string;
  name: string;
  onClick: any;
};

function ConnectTwitter({ callback, icon, name, onClick }: Props) {
  const { auth } = useAuth();
  const customHeader = {
    authorization: `Bearer ${auth}`,
  };

  return window?.isNative ? (
    <div
      className="btn btn-flex btn-outline btn-text-gray-700 btn-active-color-primary bg-state-light flex-center text-nowrap w-100 d-flex justify-content-start align-items-center gap-5"
      onClick={onClick}
    >
      <div className="symbol symbol-25px bg-light p-2">
        <img alt="Logo" src={toAbsoluteUrl(icon)} className="" />
      </div>
      {name}
    </div>
  ) : (
    <TwitterLogin
      requestTokenUrl={`${SOCIAL_API_URL_SOCIAL_CHANNELS}/TwitterLogin`}
      loginUrl={`${SOCIAL_API_URL_SOCIAL_CHANNELS}/ConnectTwitter`}
      onFailure={(e) => showToastErrorMessage("Something went wrong")}
      onSuccess={(res: any) => {
        res.json().then((body: any) => {
          const { success, message } = body;
          if (success === false) {
            showToastErrorMessage(message);
          } else {
            callback();
          }
        });
      }}
      showIcon={false}
      text="X / Twitter"
      tag={"div"}
      customHeaders={customHeader}
      children={
        <button className="btn btn-flex btn-outline btn-text-gray-700 btn-active-color-primary bg-state-light text-nowrap w-100 gap-5">
          <div className="symbol symbol-25px bg-light p-2">
            <img alt="Logo" src={toAbsoluteUrl(icon)} className="" />
          </div>
          {name}
        </button>
      }
    />
  );
}

export default ConnectTwitter;
