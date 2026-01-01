import axios, { AxiosResponse } from "axios";
import { SOCIAL_POSTS_BY_ID, SOCIAL_POSTS_LIST } from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";

export const getPostListService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(`${SOCIAL_POSTS_LIST}/post?${queryString}PageSize=12`);
};
export interface PostDetailsResponse {
  success: boolean;
  data: PostDetails;
  message: any;
  error: Error;
}

export interface PostDetails {
  otherMedia?: any;
  postTotalLike: number;
  postTotalComment: number;
  postedAccountList: PostedAccountList[];
  id: number;
  userId: string;
  postImage: string;
  postDate: string;
  scheduledate: any;
  caption: string;
  templateId: number;
  userFrameId: number;
  status: string;
  title: string;
  socialPlateformWisePosts: any;
  mediaType?: string;
}

export interface PostedAccountList {
  accountName: any;
  pageName?: string;
  userName?: string;
  postLikeCount: number;
  postCommentCount: number;
  id: number;
  postId: number;
  post: any;
  socialAccountId: any;
  platformId: number;
  platform: any;
  status: string;
  platformPostId: any;
  postUrl?: string;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export const getPostService = async (id: string | number) => {
  return axios
    .get(`${SOCIAL_POSTS_BY_ID}/${id}`)
    .then((response: AxiosResponse<PostDetailsResponse>) => response);
};
