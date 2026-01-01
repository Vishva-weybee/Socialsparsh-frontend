import { exampleBusinessCategory } from "@src/app/helpers/variables/onboarding/onboardingVariables";
import { CustomArrow } from "../../commomComponent/common/Carousels/CustomArrow";
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import { useRef, useState } from "react";
import { useScreenWidth } from "@src/app/helpers/helperFunction";
import { useNavigate } from "react-router";

export const CategoryCard = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 2000 },
      items: 4,
    },
    LargeDesktop: {
      breakpoint: { max: 1999, min: 1400 },
      items: 4,
    },
    MediumDesktop: {
      breakpoint: { max: 1399, min: 1200 },
      items: 3,
    },
    SmallDesktop: {
      breakpoint: { max: 1199, min: 768 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 768, min: 575 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 757, min: 0 },
      items: 1,
    },
  };
  const [currentState, setCurrentState] = useState<any>({ currentSlide: 0 });
  const crousalRef = useRef<any>();
  const screenWidth = useScreenWidth();
  const navigate = useNavigate();
  const handleAfterChange = () => {
    setCurrentState(crousalRef?.current?.state);
  };
  const visibleSlides = Math.floor(
    Object.values(responsive).find(
      (x: any, index: number) =>
        screenWidth < x.breakpoint.max && screenWidth > x.breakpoint.min
    )?.items || 3
  );
  return (
    <div className="d-flex align-items-center w-100 position-relative all-templates mb-10">
      {currentState?.currentSlide !== 0 && screenWidth > 766 && (
        <CustomArrow
          type={"left"}
          onClick={() => {
            crousalRef.current.previous();
          }}
        />
      )}

      <Carousel
        ref={crousalRef}
        swipeable={true}
        draggable={true}
        showDots={false}
        infinite={false}
        responsive={responsive}
        keyBoardControl={true}
        containerClass="carousel-container w-100 d-flex"
        itemClass="px-2 "
        arrows={false}
        partialVisible={false}
        renderButtonGroupOutside={true}
        afterChange={handleAfterChange}
      >
        {exampleBusinessCategory?.map((cat: any, i: number) => {
          return (
            <div
              className="card card-flush h-md-100 border border-1 border-gray-300 border-hover rounded-3"
              key={i}
            >
              <div className="card-header p-4">
                <div className="card-title m-0">
                  <h2 className="fs-5">{cat.category}</h2>
                </div>
              </div>
              <div className="card-body pt-1 p-4">
                <div className="fw-bold text-gray-600">{cat.type} Name</div>
                <div className="d-flex flex-column text-gray-600">
                  {cat.product.map((product: any, i2: number) => {
                    return (
                      <div className="d-flex align-items-center py-2" key={i2}>
                        <span className="bullet bg-primary me-3"></span>
                        {product}
                      </div>
                    );
                  })}
                </div>
              </div>{" "}
            </div>
          );
        })}
      </Carousel>

      {currentState?.currentSlide + currentState?.slidesToShow !==
        currentState?.totalItems &&
        exampleBusinessCategory?.length > visibleSlides &&
        screenWidth > 766 && (
          <CustomArrow
            type={"right"}
            onClick={() => {
              crousalRef.current.next();
            }}
          />
        )}
    </div>
  );
};
