import React, { Fragment, useEffect, useState } from "react";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import { ErrorMessage } from "formik";
import Image from "@src/app/components/commomComponent/social/image/Image";
import { PLACEHOLDER_IMAGE } from "@src/app/helpers/helperFunction";
import PlatformListWithAction from "../../social/userPanelTemplate/myPost/PlatformListWithAction";
import LoadingModal from "@src/app/components/commomComponent/common/Modals/LoadingModal";
import { useQuery } from "@tanstack/react-query";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { getPostService } from "@src/app/reducers/socialReducers/postListing/postListingService";
import { useParams } from "react-router";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.scss";

type Props = {};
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

const ViewPostsDetails = ({}: Props) => {
  const { id } = useParams();
  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["post_log"],
    queryFn: async () => getPostService(id || ""),
    refetchOnWindowFocus: false,
  });
  const [post, setPost] = useState<string[]>([]);
  useEffect(() => {
    if (data?.data?.data && data?.data?.data?.mediaType !== "VIDEO") {
      const otherMediaUrls = data?.data?.data?.otherMedia?.map((item: any) => item.mediaUrl) ?? [];
      setPost([data?.data?.data?.postImage, ...otherMediaUrls])
    }
  }, [data])

  if (isPending || isFetching) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }

  return (
    <div className="d-flex justify-content-between gap-5 flex-md-row flex-column">
      <div className="w-md-50 w-100">
        <div className={`card `}>
          <div className="card-body p-md-5 p-3">
            <div>
              <div className="bgi-no-repeat bgi-size-cover rounded min-h-250px">
              <div className="detail-view-img">
                          {data?.data?.data?.mediaType !== "VIDEO" ? (
                            post?.length > 1? (
                            <Slider {...sliderSettings}>
                              {post.map((item, index) => {
                                return (
                                  <div className="d-flex justify-content-center align-items-center mh-450px">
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
                              path={data?.data?.data?.postImage}
                              errorPath="/media/svg/files/blank-image.svg"
                            />
                          ) : (
                            <video
                              src={data?.data?.data?.postImage}
                              className="w-100 h-100 mh-600px object-fit-contain"
                              controls
                              muted
                            ></video>
                          )}
                        </div>
                <div
                  className="fs-6 fw-normal text-gray-700 mt-3 mt-md-5"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {data?.data?.data.caption}
                </div>
              </div>

              <div className="pt-0 post-preview-platform-select">
                {data?.data?.data.postedAccountList?.map(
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
                              path={platform?.facebookPagesTokens.pictureUrl}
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
        {data?.data?.data && (
          <PlatformListWithAction postDetail={data?.data?.data} />
        )}
      </div>

      <LoadingModal show={false} loadingText="Posting on Social Media…" />
    </div>
  );
};

export default ViewPostsDetails;
