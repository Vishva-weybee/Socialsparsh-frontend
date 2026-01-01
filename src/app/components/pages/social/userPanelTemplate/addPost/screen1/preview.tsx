import React, { useEffect, useState } from "react";
// Slick
import Slider from "react-slick";
// import "react-multi-carousel/lib/styles.css";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.scss";
import {
  getObjectFromLocalStorage,
  setObjectInLocalStorage,
} from "../../../../../../helpers/helperFunction";
import { connect } from "react-redux";

export interface Props {
  framesData: any;
  templateInfo: any;
  image: any;
  setFrameId: any;
  subCategory: any;
}
const Preview: React.FC<Props> = ({
  framesData,
  templateInfo,
  image,
  setFrameId,
  subCategory,
}) => {
  const postData = getObjectFromLocalStorage("postData");
  const [initialSlide, setInitialSlide] = useState<number>();
  const [isInfinite, setIsInfinite] = useState<boolean>(true);

  const getInitialSlide = (frames: any, selectedFrame: any) => {
    const indexFind = frames?.findIndex((x: any) => x.id == selectedFrame);
    setInitialSlide(indexFind == -1 ? 0 : indexFind);
    setFrameId(frames[indexFind == -1 ? 0 : indexFind]?.id);
  };

  useEffect(() => {
    if (framesData) {
      postData?.frameId
        ? getInitialSlide(framesData, postData?.frameId)
        : setInitialSlide(0);
    }
  }, [framesData, postData]);

  const handleAfterChange = (index: any) => {
    setFrameId(framesData[index]?.id);
    const newData = {
      ...postData,
      frameId: framesData[index]?.id,
      frameImage: framesData[index]?.framePath,
      categoryIds: templateInfo?.categories
        ?.map((x: any) => x.categoryId)
        ?.join(","),
    };
    setObjectInLocalStorage("postData", newData);
    setIsInfinite(false);
  };

  const sliderSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: isInfinite,
    dots: true,
    focusOnSelect: false,
    arrows: false,
    initialSlide: initialSlide,
    className: "carousel-container",
    afterChange: (index: any) => handleAfterChange(index),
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

  const [src, setSrc] = useState(
    postData?.templateImage ||
      (subCategory.subCategory.data &&
        subCategory?.subCategory?.data[0]?.templates[0]?.templateImageURL)
  );

  useEffect(() => {
    if (!postData?.templateImage && subCategory?.subCategory?.data) {
      const img = new Image();
      img.src =
        subCategory?.subCategory?.data[0]?.templates[0]?.imageURL.averageImage;
      img.onload = () => {
        setSrc(postData?.templateImage || img.src);
      };
    }
  }, [subCategory?.subCategory?.data]);

  useEffect(() => {
    if (postData?.templateImage) {
      setSrc(postData?.templateImage);
    }
  }, [postData?.templateImage]);

  useEffect(() => {
    if (postData?.averageImage) {
      const img = new Image();
      img.src = postData?.averageImage;
      img.onload = () => {
        setSrc(img.src);
      };
    }
  }, [postData?.averageImage]);

  return (
    <>
      {templateInfo && (
        <div className={`image-container card-body p-md-5 p-sm-1 p-0 h-100`}>
          {framesData?.length === 0 && (
            <div className="d-flex justify-content-center">
              <span className="text5" style={{ color: "black" }}>
                No Frames Found !
              </span>
            </div>
          )}

          {framesData?.length > 0 && (
            <Slider {...sliderSettings}>
              {framesData?.map((frameInfo: any, i: any) => {
                return (
                  <div
                    className="position-relative cursor-pointer w-500 h-500"
                    style={{ outline: "none" }}
                    data-id={frameInfo.id}
                    key={frameInfo.id}
                  >
                    {image && framesData?.length > 0 && (
                      <img className="first-image" src={src} />
                    )}
                    <img
                      id={`backgroundImage_img_${i}`}
                      draggable="false"
                      alt="img"
                      src={frameInfo.framePath}
                      decoding="async"
                      data-nimg="fill"
                      className="frame-images"
                    />
                    <noscript />
                  </div>
                );
              })}
            </Slider>
          )}
        </div>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return { subCategory: state.relatedSubCategoryReducer };
};

export default connect(mapStateToProps)(Preview);
