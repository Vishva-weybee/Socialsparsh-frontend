import axios from "axios";
import { DELETE_SOCIAL_POST } from "../../helpers/config";

//connect user google account
export const deletePostByID = (
  postId: string,
  accountId: number,
  platformId: number
) => {
  return axios.delete(
    `${DELETE_SOCIAL_POST}/${postId}/${accountId}/${platformId}`
  );
};
