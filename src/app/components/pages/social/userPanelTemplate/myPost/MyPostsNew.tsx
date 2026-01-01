import React, { useEffect } from "react";
import { connect } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import {
  PLACEHOLDER_IMAGE,
  getPostStatus,
  replaceImage,
  searchparam,
} from "../../../../../helpers/helperFunction";
import {
  cmsRelativePath,
  socialRelativePath,
} from "../../../../../helpers/relativePath";
import {
  ADD_UPDATE,
  CMS_ADD_LATEST_UPDATES,
  CMS_LATEST_UPDATES_BY_ID,
  MY_POST_DETAIL_VIEW,
  SOCIAL_VIEW_POST,
} from "../../../../../helpers/RoutesConstant";
import { getAllPostedPost } from "../../../../../reducers/socialReducers/postListing/postListingAction";
import Image from "../../../../commomComponent/social/image/Image";
import Loader from "../../../../commomComponent/common/Loader";
import { Title } from "../../../../commomComponent/common/Title";
import { NoDataFound } from "../../../../commomComponent/common/NoDataFound";
import { KTSVG } from "@src/_metronic/helpers";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { ITEMS_PER_PAGE_POST_UPDATE } from "@src/app/helpers/GlobalConstants";
import { getUpdatesAction } from "@src/app/reducers/cmsReducers/latestUpdates/updatesAction";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

interface Props {
  getPostList: any;
  postList: any;
  loadingPostList: any;
}

const MyPostsNew: React.FC<Props> = ({
  getPostList,
  postList,
  loadingPostList,
}) => {
  const { pathname } = useLocation();
  const { searchObj } = useSearchObj();

  useEffect(() => {
    if (searchObj) {
      getPostList(searchObj, pathname.includes("post"));
    }
  }, [searchObj]);

  if (loadingPostList) return <Loader fullScreen={true} />;

  const curApp = pathname.includes("post") ? "Posts" : "Updates";

  return (
    <div className="container-xxl app-container">
      <Title
        titleName={
          postList?.schedulePost?.length ? `Schedule ${curApp}` : `My ${curApp}`
        }
        backbtnClass="d-none"
      >
        <Link
          to={
            pathname.includes("post")
              ? socialRelativePath(ADD_UPDATE)
              : cmsRelativePath(CMS_ADD_LATEST_UPDATES)
          }
          className="d-flex justify-content-center"
        >
          <button className="btn btn-sm btn-primary">
            <KTSVG
              path="/media/icons/duotune/arrows/arr075.svg"
              className="svg-icon-3"
            />
            Add {curApp}
          </button>
        </Link>
      </Title>
      {postList?.length === 0 && <NoDataFound dataName="Posts" />}
      {!loadingPostList && (
        <>
          {!(
            postList?.posts?.records?.length || postList?.schedulePost?.length
          ) ? (
            <NoDataFound dataName={curApp} />
          ) : (
            <>
              {postList?.schedulePost?.length ? (
                <>
                  <div className="row g-5 g-xl-8">
                    {postList?.schedulePost?.map((post: any, index: any) => {
                      return (
                        <div
                          className="col-xl-3 col-md-4 col-sm-4 col-6"
                          key={index}
                        >
                          <div className="card card-flush">
                            <Link
                              to={
                                pathname.includes("post")
                                  ? socialRelativePath(
                                    `${SOCIAL_VIEW_POST}/${post.id}`
                                  )
                                  : cmsRelativePath(
                                    `${CMS_LATEST_UPDATES_BY_ID}/${post.id}`
                                  )
                              }
                              className="p-sm-3 p-2 border border-2 border-gray-300 border-hover rounded-3 shadow-sm"
                            >
                              <div className="d-flex flex-column  justify-content-between mb-2">
                                <div className="d-flex justify-content-between align-items-center">
                                  <span className="fw-semibold text-muted fs-8">
                                    {post.scheduledate || "Best Time"}
                                  </span>
                                  <div>
                                    <span
                                      className={`fs-8 badge badge-light-${
                                        getPostStatus(post.status).class
                                      }`}
                                    >
                                      {getPostStatus(post.status).display}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              {post.mediaType === "IMAGE" ? (<Image
                                errorPath={PLACEHOLDER_IMAGE}
                                path={post.postImage}
                                className={"fit-video"}
                              />) : (<video
                                onMouseOver={(e: any) => e?.target?.play()}
                                onMouseLeave={(e: any) => e?.target?.pause()}
                                src={`${post.postImage}#t=0.1`}
                                preload="metadata"
                                className="fit-video"
                                muted
                                onError={(err: any) => replaceImage(err)} />)}
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : null}
              <>
                {postList?.schedulePost?.length &&
                  postList?.posts?.records?.length ? (
                  <div className="pt-5 pb-3">
                    <span className="head4">My {curApp}</span>
                  </div>
                ) : null}
                <div className="row g-5 g-xl-8">
                  {postList?.posts?.records?.map((post: any, index: any) => {
                    return (
                      <div
                        className="col-xl-3 col-md-4 col-sm-4 col-6"
                        key={index}
                      >
                        <div className="card card-flush h-100 ">
                          <Link
                            to={
                              pathname.includes("post")
                                ? socialRelativePath(
                                  `${SOCIAL_VIEW_POST}/${post.id}`
                                )
                                : cmsRelativePath(
                                  `${CMS_LATEST_UPDATES_BY_ID}/${post.id}`
                                )
                            }
                            className="p-sm-3 p-2 border border-2 border-gray-300 border-hover rounded-3 shadow-sm h-100"
                          >
                            <div className="d-flex flex-column  justify-content-between mb-2">
                              <div className="d-flex justify-content-between align-items-center">
                                <span className="fw-semibold text-muted fs-8">
                                  {post.postDate ||
                                    post.scheduledate ||
                                    "Best Time"}
                                </span>
                                <div>
                                  <span
                                    className={`fs-8 badge badge-light-${
                                      getPostStatus(post.status).class
                                      }`}
                                  >
                                    {getPostStatus(post.status).display}
                                  </span>
                                </div>
                              </div>
                            </div>
                            {post.mediaType === "IMAGE" ? (
                              <Image
                                className={"fit-video"}
                                errorPath={PLACEHOLDER_IMAGE}
                                path={post.postImage}
                              />
                            ) : (
                              <video
                                onMouseOver={(e: any) => e?.target?.play()}
                                onMouseLeave={(e: any) => e?.target?.pause()}
                                src={`${post.postImage}#t=0.1`}
                                preload="metadata"
                                className="fit-video"
                                muted
                                onError={(err: any) => replaceImage(err)}
                              />
                            )}
                          </Link>
                        </div>
                      </div>
                    );
                  })}

                  <Pagination
                    total_Record_Count={postList?.posts?.total_Record_Count}
                    itemsPerPage={ITEMS_PER_PAGE_POST_UPDATE}
                    handlePagination={() => {}}
                  />
                </div>
              </>
            </>
          )}
        </>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    postList: state.postListReducer?.postListDetails,
    loadingPostList: state.postListReducer?.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getPostList: (searchObj: searchparam, isPost: boolean) =>
      dispatch(
        isPost ? getAllPostedPost(searchObj) : getUpdatesAction(searchObj)
      ),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MyPostsNew);
