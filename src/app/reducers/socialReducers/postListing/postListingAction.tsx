import { deletePostByID } from "@src/app/services/user/post";
import {
  DELETE_POST_FAILURE,
  DELETE_POST_REQUEST,
  DELETE_POST_SUCCESS,
  GET_POST_FAILURE,
  GET_POST_LIST_FAILURE,
  GET_POST_LIST_REQUEST,
  GET_POST_LIST_SUCCESS,
  GET_POST_REQUEST,
  GET_POST_SUCCESS,
} from "../actionTypes";
import { getPostListService, getPostService } from "./postListingService";
import { showToastSuccessMessage } from "@src/app/components/pages/card/helper";
import { searchparam } from "@src/app/helpers/helperFunction";

const postListRequest = (type: string) => {
  return {
    type: type,
  };
};
const postListSuccess = (type: string, data: any) => {
  return {
    type: type,
    payload: data,
  };
};
const postListFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const getAllPostedPost = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(postListRequest(GET_POST_LIST_REQUEST));

    await getPostListService(searchObj).then(
      (result: any) =>
        dispatch(postListSuccess(GET_POST_LIST_SUCCESS, result.data.data)),
      (error: any) =>
        dispatch(postListFailure(GET_POST_LIST_FAILURE, error.message))
    );
  };
};

export const getPost = (id: number) => {
  return async (dispatch: any) => {
    dispatch(postListRequest(GET_POST_REQUEST));

    await getPostService(id).then(
      (result: any) => dispatch(postListSuccess(GET_POST_SUCCESS, result.data)),
      (error: any) => dispatch(postListFailure(GET_POST_FAILURE, error.message))
    );
  };
};

export const deletePost = (
  postId: string,
  id: number,
  platformId: number,
  schedule: string,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(postListRequest(DELETE_POST_REQUEST));

    await deletePostByID(postId, id, platformId).then(
      (result: any) => {
        if (result.data.success === true) {
          dispatch(
            getPost(parseInt(postId)),
            dispatch(postListSuccess(DELETE_POST_SUCCESS, result.data))
          );
          showToastSuccessMessage(result.data.message);
          callback();
        }
      },
      (error: any) =>
        dispatch(postListFailure(DELETE_POST_FAILURE, error.message))
    );
  };
};
