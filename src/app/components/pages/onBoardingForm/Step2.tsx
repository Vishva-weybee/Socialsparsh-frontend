import React from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import SocialAccount from "../../commomComponent/common/SocialAccount";
import SocialAccountConnect from "../../commomComponent/common/SocialAccountConnect";

const Step2: React.FC = () => {
  const Google_ID = import.meta.env.VITE_REACT_APP_GOOGLE_ID;
  return (
    <GoogleOAuthProvider clientId={Google_ID}>
      <SocialAccount allowConnect />
      <SocialAccountConnect/>
    </GoogleOAuthProvider>
  );
};

export default Step2;
