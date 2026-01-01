import { FC, useState } from "react";
import { KTSVG } from "../../../../../../_metronic/helpers";
import { Field, Form, Formik } from "formik";
import {
  getPostStatus,
  getSocialMediaById,
  getSocialMedia,
} from "@helpers/helperFunction";
import { connect } from "react-redux";
import { addPostToSocialChannels } from "../../../../../reducers/socialReducers/connectAccount/connectAccountAction";
import { socialRelativePath } from "@helpers/relativePath";
import { SOCIAL_VIEW_POST } from "@helpers/RoutesConstant";
import { useNavigate, useParams } from "react-router-dom";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import { deletePost } from "@src/app/reducers/socialReducers/postListing/postListingAction";
import { DELETING } from "@src/app/helpers/GlobalConstants";
import {
  PostDetails,
  PostedAccountList,
} from "@src/app/reducers/socialReducers/postListing/postListingService";

type props = {
  postDetail: PostDetails;
  addPostToSocialChannelsDispatch: Function;
  deletePostByPlatform: Function;
  postDeleting: boolean;
};

const PlatformListWithAction: FC<props> = ({
  postDetail,
  addPostToSocialChannelsDispatch,
  deletePostByPlatform,
  postDeleting,
}) => {
  const [isRepost, setIsRepost] = useState(false);
  const navigate = useNavigate();
  const params = useParams();
  const [selected, setSelected] = useState<{
    postId: string;
    id: number;
    platformId: number;
  } | null>(null);

  const handleSubmit = (values: any) => {
    const temp = values.values
      .filter((x: any) => x.checked)
      .map(({ id, platformId, ...x }: any) => {
        return { id: id, socialPlatformId: platformId };
      });
    const newFormData: any = {
      // App: "post",
      // templateId: postDetail?.templateId,
      // frameId: postDetail?.userFrameId,
      // UserId: postDetail?.userId,
      // Caption: postDetail?.caption,
      Platform: JSON.stringify(temp),
      id: postDetail?.id,
      mediaType: postDetail?.mediaType,
    };
    if (temp.length) {
      addPostToSocialChannelsDispatch(newFormData, () =>
        navigate(socialRelativePath(SOCIAL_VIEW_POST))
      );
    }
  };

  return (
    <div className="card card-xl-stretch w-100">
      <AlertModal
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        alertType=""
        alertTitle="Delete post?"
        alertBody="This post will be deleted"
        cancelBtn="Cancel"
        isDelete
        confirmBtn={postDeleting ? DELETING : "Delete"}
        cancelFun={() => setSelected(null)}
        confirmFun={() =>
          selected &&
          deletePostByPlatform(
            selected.postId,
            selected.id,
            selected.platformId,
            params.schedule,
            () => {}
          )
        }
        show={selected !== null}
        onHide={() => setSelected(null)}
      />
      <Formik
        initialValues={{
          values: postDetail?.postedAccountList?.filter(
            (x: PostedAccountList) => x.status === "FAILED"
          ),
        }}
        onSubmit={(values) => handleSubmit(values)}
      >
        {(values) => {
          return (
            <Form className="form">
              <div className="card-header p-md-5 p-3 align-items-center border-bottom">
                <h3 className="card-title align-items-start flex-column">
                  <span className="fw-bold text-dark">Social Media</span>
                  <span className="text-muted mt-1 fw-semibold fs-7">
                    {postDetail?.postDate || postDetail?.scheduledate
                      ? `${
                          postDetail?.postDate ? "Posted on " : "Scheduled for "
                        } ${postDetail?.postDate || postDetail?.scheduledate} `
                      : "Best Time"}
                  </span>
                </h3>
                {postDetail.status === "FAILED" &&
                  !isRepost &&
                  localStorage.getItem("role") === "User" && (
                    <div className="card-toolbar">
                      <button
                        type="button"
                        className="btn btn-sm btn-light-primary"
                        onClick={() => setIsRepost(!isRepost)}
                      >
                        Repost
                      </button>
                    </div>
                  )}
              </div>
              <div className="card-body pt-3 p-md-5 p-3">
                {!isRepost ? (
                  postDetail?.postedAccountList.length > 0 ? (
                    <>
                      {postDetail?.postedAccountList?.map(
                        (platform: PostedAccountList, index: number) => {
                          return (
                            <div key={index}>
                              <div className="d-flex align-items-sm-center">
                                <div className="symbol symbol-60px me-4">
                                  <div className="symbol-label">
                                    <KTSVG
                                      path={
                                        getSocialMedia(platform.platformId)
                                          .image
                                      }
                                      className="svg-icon-1"
                                    />
                                  </div>
                                </div>
                                <div className="d-flex flex-row-fluid flex-wrap align-items-center">
                                  <div className="flex-grow-1 me-2">
                                    <a
                                      className="text-gray-800 fw-bold fs-6 text-hover-primary"
                                      href={platform.postUrl}
                                      target="_blank"
                                    >
                                      {platform.accountName
                                        ? platform.accountName
                                        : platform.accountName}
                                    </a>
                                    <span className="text-muted fw-semibold d-block pt-1">
                                      {
                                        getSocialMediaById(platform.platformId)
                                          .name
                                      }
                                    </span>
                                  </div>
                                  <span
                                    className={`badge badge-light-${
                                      getPostStatus(platform.status).class
                                    } fs-8 fw-bold my-2`}
                                  >
                                    {getPostStatus(platform.status).display}
                                  </span>
                                  {(platform.status !== "SUCCESS" ||
                                    platform.platformId === 5) &&
                                    localStorage.getItem("role") === "User" && (
                                      <span
                                        className="text-muted fw-semibold d-block ms-2 cursor-pointer fs-8 "
                                        title={"Delete"}
                                        onClick={() => {
                                          setSelected({
                                            ...platform,
                                            postId: params.id || "",
                                          });
                                        }}
                                      >
                                        <KTSVG
                                          path={`/media/icons/duotune/general/gen034.svg`}
                                          className={`svg-icon-2 text-danger`}
                                        />
                                      </span>
                                    )}
                                </div>
                              </div>
                              {index !=
                                postDetail.postedAccountList.length - 1 && (
                                <div className="separator separator-dashed my-4"></div>
                              )}
                            </div>
                          );
                        }
                      )}
                    </>
                  ) : (
                    <div className="d-flex align-items-center justify-content-center h6">
                      No accounts found
                    </div>
                  )
                ) : (
                  <>
                    {postDetail?.postedAccountList
                      ?.filter(
                        (platform: PostedAccountList) =>
                          platform.status === "FAILED"
                      )
                      .map((platform: PostedAccountList, index: number) => {
                        return (
                          <label
                            className="d-flex align-items-sm-center mb-7 cursor-pointer"
                            key={index}
                            role="group"
                            aria-labelledby="checkbox-group"
                          >
                            <div className="symbol symbol-60px me-4">
                              <div className="symbol-label">
                                <KTSVG
                                  path={
                                    getSocialMedia(platform.platformId).image
                                  }
                                  className="svg-icon-1"
                                />
                              </div>
                            </div>
                            <div className="d-flex flex-row-fluid flex-wrap align-items-center">
                              <div className="flex-grow-1 me-2">
                                <a
                                  href="#"
                                  className="text-gray-800 fw-bold text-hover-primary fs-6"
                                >
                                  {platform?.pageName
                                    ? platform.pageName
                                    : platform.userName}
                                </a>
                                <span className="text-muted fw-semibold d-block pt-1">
                                  {getSocialMediaById(platform.platformId).name}
                                </span>
                              </div>
                              <div className="form-check form-check-custom form-check-solid">
                                <Field
                                  type="checkbox"
                                  className="form-check-input"
                                  name={`values[${index}].checked`}
                                />
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    <div className="d-flex justify-content-end align-items-center gap-5">
                      {values.values.values.length > 0 && (
                        <button
                          className="btn btn-sm btn-light-primary"
                          type="submit"
                          disabled={
                            values.values.values.filter((x: any) => x.checked)
                              .length === 0
                          }
                        >
                          Post
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-light"
                        type="button"
                        onClick={() => setIsRepost(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    addPostRes: state.addPostReducer.error,
    loadingStatusForPost: state.postToSocialChannelReducer.loading,
    postDeleting: state.postDeleteReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addPostToSocialChannelsDispatch: (data: object, callback: Function) =>
      dispatch(addPostToSocialChannels(data, callback)),
    deletePostByPlatform: (
      postId: string,
      id: number,
      platformId: number,
      schedule: string,
      callback: Function
    ) => dispatch(deletePost(postId, id, platformId, schedule, callback)),
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PlatformListWithAction);
