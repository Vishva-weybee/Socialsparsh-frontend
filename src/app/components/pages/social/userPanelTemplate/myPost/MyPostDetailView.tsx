import { FC, useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams, useRoutes } from "react-router-dom";
import {
  PLACEHOLDER_IMAGE,
  convertToLocalTime,
} from "../../../../../helpers/helperFunction";
import { getPost } from "../../../../../reducers/socialReducers/postListing/postListingAction";
import Loader from "../../../../commomComponent/common/Loader";
import Image from "../../../../commomComponent/social/image/Image";
import ErrorMessage from "../../../../../helpers/ErrorMessage";
import PlatformListWithAction from "./PlatformListWithAction";
import { Fragment } from "react";
import { Title } from "@src/app/components/commomComponent/common/Title";
import LoadingModal from "@src/app/components/commomComponent/common/Modals/LoadingModal";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.scss";
type props = {
  getPostById: Function;
  postDetail: any;
  loadingStatusForPost: any;
  loginDetails: any;
};

const sliderSettings = {
  slidesToShow: 1,
  slidesToScroll: 1,
  infinite: false,
  dots: true,
  focusOnSelect: false,
  arrows: false,
  initialSlide: 0,
  className: "carousel-container",

  draggable: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
      },
    },

    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

export const MyPostDetailView: FC<props> = ({
  postDetail,
  getPostById,
  loadingStatusForPost,
  loginDetails,
}) => {
  const params = useParams();
  const isWeb = window.location.pathname.includes("web");
  const [post, setPost] = useState<string[]>([]);
  useEffect(() => {
    if (postDetail?.post?.data && postDetail.post.data.mediaType !== "VIDEO") {
      const otherMediaUrls = postDetail?.post?.data?.otherMedia?.map((item: any) => item.mediaUrl) ?? [];
      setPost([postDetail?.post?.data?.postImage, ...otherMediaUrls])
    }
  }, [postDetail])

  useEffect(() => {
    const isSchedule = Number(params.schedule) === 1;
    getPostById(params.id, isSchedule);
  }, []);

  if (postDetail.loading) return <Loader fullScreen />;
  return (
    <div className="app-container container-xxl pt-3 pt-lg-0">
      <FixedHeader>
        <Title
          titleName={
            !isWeb
              ? "Post Details"
              : `Update Details - ${postDetail?.post?.data?.title} `
          }
        />
      </FixedHeader>
      {postDetail.error ? (
        <ErrorMessage err={postDetail.error} />
      ) : (
        <>
          {postDetail.post.success && (
            <div className="d-flex justify-content-between gap-5 flex-md-row flex-column">
              <div className="w-md-50 w-100">
                <div className={`card `}>
                  <div className="card-body p-md-5 p-3">
                    <div>
                      <div className="bgi-no-repeat bgi-size-cover rounded">
                        <div className="detail-view-img">
                          {postDetail?.post?.data?.mediaType !== "VIDEO" ? (
                            post?.length > 1? (
                            <Slider {...sliderSettings}>
                              {post.map((item, index) => {
                                return (
                                  <div className="d-flex justify-content-center align-items-center mh-450px" key={index}>
                                  <img
                                    src={item}
                                    alt="Uploaded"
                                    className="media-element w-100 h-100 mh-450px object-fit-contain"
                                  />
                                  </div>
                                )
                              })}
                            </Slider>) : 
                            <Image
                              path={postDetail?.post?.data?.postImage}
                              errorPath="/media/svg/files/blank-image.svg"
                            />
                          ) : (
                            <video
                              src={postDetail?.post?.data?.postImage}
                              className="w-100 h-100 mh-600px object-fit-contain"
                              controls
                              muted
                            ></video>
                          )}
                        </div>
                        <div
                          className="fs-6 fw-normal text-gray-700 mt-7 mt-md-10"
                          style={{ whiteSpace: "pre-line" }}
                        >
                          {postDetail?.post?.data?.caption}
                        </div>
                      </div>

                      <div className="pt-0 post-preview-platform-select">
                        {postDetail?.post?.data?.postedAccountList?.map(
                          (platform: any, index: any) => {
                            if (platform?.facebookPagesTokens) {
                              return (
                                <div className="d-flex pt-6 gap-3" key={index}>
                                  <div
                                    className={
                                      "cursor-pointer symbol symbol-35px symbol-md-40px"
                                    }
                                  >
                                    <Image
                                      path={
                                        platform?.facebookPagesTokens.pictureUrl
                                      }
                                      errorPath={PLACEHOLDER_IMAGE}
                                    />
                                  </div>
                                  <div>
                                    <div className="text-gray-800 text-hover-primary fw-bold me-6">
                                      {platform?.facebookPagesTokens?.pageName}
                                    </div>
                                  </div>
                                </div>
                              );
                            } else {
                              return <Fragment key={index}></Fragment>;
                            }
                          }
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-md-50 w-100">
                <PlatformListWithAction postDetail={postDetail?.post?.data} />
              </div>

              <LoadingModal
                show={loadingStatusForPost}
                loadingText="Posting on Social Media…"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    postDetail: state.getPostReducer,
    addPostRes: state.addPostReducer.error,
    loadingStatusForPost: state.postToSocialChannelReducer.loading,
    loginDetails: state.loginDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getPostById: (id: number) => dispatch(getPost(id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MyPostDetailView);
