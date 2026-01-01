import { FC, useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import { socialRelativePath } from "../../../../../helpers/relativePath";
import { SOCIAL_TEMPLATE_SUB_CATEGORY } from "../../../../../helpers/RoutesConstant";
import { useNavigate } from "react-router-dom";
import {
  removeObjectFromLocalStorage,
  replaceImage,
  setObjectInLocalStorage,
  useScreenWidth,
} from "../../../../../helpers/helperFunction";
import { CustomArrow } from "../../../../commomComponent/common/Carousels/CustomArrow";
import moment from "moment";

export interface Props {
  template: any;
  isMyTemplate: boolean;
}

const CardComponent: FC<Props> = ({ template, isMyTemplate }) => {
  const navigate = useNavigate();
  const crousalRef = useRef<any>();
  const screenWidth = useScreenWidth();
  const [currentState, setCurrentState] = useState<any>({ currentSlide: 0 });

  const [templateList, setTemplateList] = useState<any[]>();

  useEffect(() => {
    setTemplateList(
      isMyTemplate ? template?.templates : template?.subCategories
    );
  }, []);

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 2000 },
      items: 7,
    },
    LargeDesktop: {
      breakpoint: { max: 1999, min: 1400 },
      items: 6,
    },
    MediumDesktop: {
      breakpoint: { max: 1399, min: 1200 },
      items: 5,
    },
    SmallDesktop: {
      breakpoint: { max: 1199, min: 768 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 768, min: 575 },
      items: 4,
    },
    mobile: {
      breakpoint: { max: 757, min: 0 },
      items: 2.4,
    },
  };

  const handleNavigation = (catName: any = "", id: any, template: any) => {
    navigate(
      socialRelativePath(`${SOCIAL_TEMPLATE_SUB_CATEGORY}add-post/${id}`),
      { state: catName }
    );
    removeObjectFromLocalStorage("postData");

    if (isMyTemplate) {
      const locatStoreData = {
        templateId: template.id,
        templateImage: template.templateImageURL,
      };
      setObjectInLocalStorage("postData", locatStoreData);
    }
  };

  // this function will after the slides is changed
  const handleAfterChange = () => {
    // set the state to carousel's ref after the slides will changes, so we get the correct refrence of carousel
    setCurrentState(crousalRef?.current?.state);
  };

  // Check how many slides is going to fit in cuurent viewport
  // This will use responsive object to find
  const visibleSlides = Math.floor(
    Object.values(responsive).find(
      (x: any) =>
        screenWidth < x.breakpoint.max && screenWidth > x.breakpoint.min
    )?.items || 3
  );

  return (
    <>
      {templateList?.length ? (
        <div className={!isMyTemplate ? "pt-3" : ""}>
          <div className="d-flex justify-content-between">
            <div className={"head4 mb-3 ms-3"}>{template.name}</div>
          </div>
          <div className="d-flex align-items-center w-100 dashboard-carousel  mb-md-5 mb-0 position-relative">
            {currentState?.currentSlide !== 0 && screenWidth > 766 && (
              <CustomArrow
                type={"left"}
                onClick={() => {
                  crousalRef.current.previous();
                }}
                isSubCat={template.subCategories != null ? true : false}
              />
            )}
            <Carousel
              ref={crousalRef}
              swipeable={false}
              draggable={true}
              showDots={false}
              infinite={false}
              responsive={responsive}
              keyBoardControl={true}
              containerClass="carousel-container  w-100"
              itemClass="px-3"
              arrows={false}
              partialVisible={false}
              renderButtonGroupOutside={true}
              afterChange={handleAfterChange}
              slidesToSlide={visibleSlides - 1}
            >
              {templateList?.map((templates: any, index: any) => {
                return (
                  <div
                    key={index}
                    className="dashboard-carousel-item cursor-pointer position-relative"
                    onClick={(e: any) => {
                      handleNavigation(
                        isMyTemplate
                          ? templates.subCategoryId?.join(",") || ""
                          : templates.id,
                        isMyTemplate
                          ? templates.subCategoryId[0]
                          : templates.id,
                        templates
                      );
                    }}
                  >
                    <div
                      className={`rounded${
                        !isMyTemplate ? "-top" : ""
                      } overflow-hidden`}
                    >
                      {templates?.eventDate && (
                        <div className="event-date-wrapper bg-primary px-md-2 px-1 py-md-1 py-0 rounded">
                          <span className="fs-md-8 fs-9 text-white fw-semibold">
                            {moment(templates?.eventDate).format("DD-MMM-YYYY")}
                          </span>
                        </div>
                      )}
                      <img
                        src={
                          isMyTemplate
                            ? templates.templateImageURL
                            : templates.subCategoryImage ||
                              "/media/svg/files/blank-image.svg"
                        }
                        alt="img"
                        id={templates.id}
                        onError={(err: any) => replaceImage(err)}
                        className="upcoming-event-images"
                      />
                    </div>
                    {!isMyTemplate && (
                      <div className="bg-white p-md-5 p-2 rounded-bottom">
                        <span className="fw-semibold fs-md-5 fs-7">
                          {templates?.name}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </Carousel>
            {currentState?.currentSlide + currentState?.slidesToShow !==
              currentState?.totalItems &&
              templateList.length > visibleSlides &&
              screenWidth > 766 && (
                <CustomArrow
                  type={"right"}
                  onClick={() => {
                    crousalRef.current.next();
                  }}
                  isSubCat={template.subCategories != null ? true : false}
                />
              )}
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default CardComponent;
