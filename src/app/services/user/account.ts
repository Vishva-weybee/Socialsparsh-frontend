import axios from "axios";
import { PROFILE_LINK_GOOGLE, PROFILE_LINK_YOUTUBE } from "../../helpers/config";

//connect user google account
export const linkUserGoogleAccounts = (code: string) => {
  return axios.post(PROFILE_LINK_GOOGLE, { code });
};

export const LinkUserYouTubeChannel = (code: string) => {
  return axios.post(PROFILE_LINK_YOUTUBE, { code });
}
