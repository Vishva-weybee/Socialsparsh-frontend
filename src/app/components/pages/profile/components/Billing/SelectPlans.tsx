import { Fragment, useRef, useState } from "react";
import axios from "axios";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import { GET_PAYMENT_URL } from "@src/app/helpers/config";
import { useActiveSubscriptionPackagesQuery } from "@src/app/hooks/queries/common";
import { Packages } from "@src/app/services/admin/subscriptionPackages";
import { useMutation } from "@tanstack/react-query";
import Loader from "@src/app/components/commomComponent/common/Loader";
import {
  getValidityUnit,
  useScreenWidth,
} from "@src/app/helpers/helperFunction";
import { CustomArrow } from "@src/app/components/commomComponent/common/Carousels/CustomArrow";
import Carousel from "react-multi-carousel";
import { useNavigate } from "react-router";

type Props = { isUser: boolean; details: any };

function SelectPlans({ isUser, details }: Props) {
  const { data, isFetching } = useActiveSubscriptionPackagesQuery();
  const [current, setCurrent] = useState(0);
  const mutation = useMutation({
    mutationFn: (id: number) => {
      setCurrent(id); // Example to set current planId
      const subscriptionPlans = [
        {
          planId: id,
          quantity: 1,
        },
      ];
      return axios.post(`${GET_PAYMENT_URL}`, subscriptionPlans, {
        headers: {
          "Content-Type": "application/json",
        },
      });
    },

    onSuccess: async (data) => {
      localStorage.setItem("_t", data.data.data.logId);
      window.open(data.data.data.url || data.data.data.short_url, "_self");
    },
  });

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
      items: 1.2,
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

  if (isFetching) {
    return <Loader fullScreen />;
  }

  const activePlans =
    data?.data?.filter((x) => x.isActive && x.price !== 0) || [];
  const renewalPlan = data?.data?.find((x) => x.isRenewal && x.price != 0);
  renewalPlan && activePlans?.unshift(renewalPlan);
  return (
    <Fragment>
      {isUser && (
        <>
          <div className="d-flex align-items-center w-100 position-relative all-templates">
            {currentState?.currentSlide !== 0 && screenWidth > 766 && (
              <CustomArrow
                type={"left"}
                onClick={() => {
                  crousalRef.current.previous();
                }}
                diff="13"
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
              {activePlans?.map(
                (pkg: Packages, index: number) =>
                  (pkg.isActive || pkg.isRenewal) &&
                  pkg.price !== 0 && (
                    <div
                      className="d-flex h-100 align-items-center border rounded-3"
                      key={index}
                    >
                      <div className="w-100 d-flex flex-column flex-center  bg-white bg-opacity-75 py-10 px-10 h-100 rounded-3">
                        <div
                          className="mb-7 text-center"
                          style={{
                            borderTopColor: "#ae02d4 !important",
                            borderTopWidth: "20px !important",
                          }}
                        >
                          <h1 className="text-gray-900 mb-5 fw-bolder">
                            {pkg.name}
                          </h1>

                          <div className="text-gray-600 fw-semibold mb-5">
                            {`Validity ${
                              pkg.validity == 0
                                ? "Current Plan"
                                : `${pkg.validity} ${getValidityUnit(
                                    pkg.validityType
                                  )}${pkg.validity > 1 ? "s" : ""}`
                            } 
                        `}
                          </div>

                          <div className="text-center">
                            <span className="mb-2 text-primary">&#8377;</span>
                            <span className="fs-3x fw-bold text-primary">
                              {pkg.discountedPrice < pkg.price
                                ? pkg.discountedPrice
                                : pkg.price}
                            </span>
                            {pkg.discountedPrice < pkg.price && (
                              <span className="ps-3 fw-semibold opacity-50">
                                <del data-kt-element="period">
                                  &#8377;{pkg.price}
                                </del>
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="w-100 mb-10">
                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              Post
                            </span>
                            {pkg.post ? pkg.post : "-"}
                          </div>
                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              Web
                            </span>
                            {pkg.web ? pkg.web : "-"}
                          </div>
                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              Card
                            </span>
                            {pkg.card ? pkg.card : "-"}
                          </div>
                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              Bot
                            </span>
                            {pkg.bot ? pkg.bot : "-"}
                          </div>
                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              Campaign
                            </span>
                            {pkg.campaign ? pkg.campaign : "-"}
                          </div>
                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              WhatsApp
                            </span>
                            {pkg.whatsapp ? pkg.whatsapp : "-"}
                          </div>

                          <div className="d-flex align-items-center mb-5">
                            <span className="fw-semibold fs-6 text-gray-800 flex-grow-1 pe-3">
                              Automation
                            </span>
                            {/* @ts-ignore */}
                            {pkg.automation ? pkg.automation : "-"}
                          </div>
                        </div>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => mutation.mutate(pkg.id)}
                          disabled={current === pkg.id}
                        >
                          {current === pkg.id
                            ? PLEASE_WAIT
                            : pkg.isRenewal
                            ? "Renew now"
                            : "Pay Now"}
                        </button>
                      </div>
                    </div>
                  )
              )}
            </Carousel>

            {currentState?.currentSlide + currentState?.slidesToShow !==
              currentState?.totalItems &&
              activePlans &&
              activePlans?.length > visibleSlides &&
              screenWidth > 766 && (
                <CustomArrow
                  type={"right"}
                  onClick={() => {
                    crousalRef.current.next();
                  }}
                  diff="13"
                />
              )}
          </div>
        </>
      )}
    </Fragment>
  );
}

export default SelectPlans;
