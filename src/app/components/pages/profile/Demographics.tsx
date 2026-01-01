import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  getUserSelectedLocation,
  showToastMessageSuccess,
  useScreenWidth,
} from "../../../helpers/helperFunction";
import {
  addBrandInfoAction,
  addLocationAction,
  getBrandInfoAction,
  getUserLocationAction,
} from "../../../reducers/onBoardingReducers/onboardingAction";
import { Form, Formik } from "formik";
import Step4 from "../../pages/onBoardingForm/Step4";
import { CANCEL, PLEASE_WAIT, SUBMIT } from "../../../helpers/GlobalConstants";
import { useParams } from "react-router";
import * as Yup from "yup";
import Loader from "../../commomComponent/common/Loader";
export interface props {
  locationList: any;
  getUserLocation: Function;
  loading: any;
  postLocationRes: any;
  postLocation: Function;
  getBrandInfo: Function;
  brandInfo: any;
  addBrandInfo: Function;
}

const Demographics: React.FC<props> = ({
  loading,
  getUserLocation,
  locationList,
  postLocationRes,
  postLocation,
  getBrandInfo,
  brandInfo,
  addBrandInfo,
}) => {
  const screenWidth = useScreenWidth();
  const [showEdit, setShowEdit] = useState<any>();
  const array: any = [];
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getUserLocation(id);
      getBrandInfo(id);
    } else {
      getUserLocation();
      getBrandInfo();
    }
  }, [id]);

  if (locationList?.data) {
    array.push(
      ...locationList?.data?.countries,
      ...locationList?.data?.cities,
      ...locationList?.data.states
    );
  }

  const onSubmit = (values: any) => {
    const updatedValues = {
      ...values.brandInfo,
      secondary_keyword: [
        ...values.brandInfo.secondary_keyword,
        ...values.brandInfo.sKeywords,
      ],
      primary_keyword: [
        ...values.brandInfo.primary_keyword,
        ...values.brandInfo.pKeywords,
      ],
    };
    addBrandInfo(
      updatedValues,
      () => {
        postLocation(
          getUserSelectedLocation(values),
          () => {
            getUserLocation(id && id);
            setShowEdit(false);
            showToastMessageSuccess("Business Details Submitted Successfully");
          },
          id && id
        );
      },
      id && id
    );
  };

  // Step 2
  const validate = Yup.object().shape({
    brandInfo: Yup.object().shape({
      siteOneLineDescription: Yup.string()
        .max(250, "You can enter only 250 characters")
        .required("One line description is required"),
      aiDesription: Yup.string().required("Business Description is required"),

      secondary_keyword: Yup.array().test({
        name: "required-without-sKeywords",
        test: function (value) {
          const keywordLength = this.parent.sKeywords.length;
          return value?.length || keywordLength;
        },
        message: "At least one keyword is required",
      }),
      sKeywords: Yup.array().test({
        name: "required-without-secondary_keyword",
        test: function (value: any) {
          const keywordLength = this.parent.secondary_keyword.length;
          return value?.length || keywordLength;
        },
        message: "At least one keyword is required",
      }),
      primary_keyword: Yup.array().test({
        name: "required-without-pKeywords",
        test: function (value: any) {
          const keywordLength = this.parent.pKeywords.length;
          return value?.length || keywordLength;
        },
        message: "At least one keyword is required",
      }),
      pKeywords: Yup.array().test({
        name: "required-without-primary_keyword",
        test: function (value: any) {
          const keywordLength = this.parent.primary_keyword.length;
          return value?.length || keywordLength;
        },
        message: "At least one keyword is required",
      }),
    }),

    location: Yup.array()
      .min(1, "Please select at least one location")
      .required(),
  });

  return (
    <div className={`card mt-0 mt-sm-5 ${id ? "mb-10" : ""}`}>
      <div className="card-header align-items-center px-5">
        <div className="card-title m-0 ">
          <h3 className="fw-bold m-0">Business Details</h3>
        </div>
        {!showEdit && (
          <div className="btn btn-primary" onClick={() => setShowEdit(true)}>
            Edit Details
          </div>
        )}
      </div>

      {showEdit ? (
        <>
          <div className="card-body p-5">
            <Formik
              initialValues={{
                brandInfo: {
                  ...brandInfo?.res?.data,
                  sKeywords: [],
                  pKeywords: [],
                },
                location: array.map((x: any) => {
                  return { ...x, label: x.name, value: x.name };
                }),
              }}
              validationSchema={validate}
              onSubmit={onSubmit}
              // enableReinitialize
            >
              {({ values, setFieldValue, errors, setErrors }) => {
                return (
                  <Form>
                    <Step4
                      setFieldValue={setFieldValue}
                      values={values}
                      setErrors={setErrors}
                    />
                    <div className="d-flex justify-content-end align-items-center gap-5 pt-6">
                      <div>
                        <button
                          className="btn btn-light"
                          type="button"
                          onClick={() => setShowEdit(false)}
                        >
                          <span> {CANCEL}</span>
                        </button>
                      </div>
                      <div>
                        <button
                          className="btn btn-primary"
                          type="submit"
                          disabled={
                            brandInfo.loading || postLocationRes.loading
                          }
                        >
                          {brandInfo.loading || postLocationRes.loading
                            ? PLEASE_WAIT
                            : SUBMIT}
                        </button>
                      </div>
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </div>
        </>
      ) : (
        <div className="card-body p-5">
          {loading || brandInfo.loading ? (
            <Loader />
          ) : (
            <>
              {" "}
              {locationList && brandInfo?.res?.data && (
                <>
                  {" "}
                  <div className="row mb-7">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Explain your business in one line{" "}
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">
                        {brandInfo?.res?.data?.siteOneLineDescription}
                      </span>
                      {!brandInfo?.res?.data?.siteOneLineDescription && <span>-</span>}
                    </div>
                  </div>
                  <div className="row mb-7">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Business Locations{" "}
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">
                        {locationList?.data?.countries?.map(
                          (country: any, i: number) => {
                            return (
                              <span
                                className="badge badge-light-primary fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2"
                                key={i}
                              >
                                {country.name}
                              </span>
                            );
                          }
                        )}
                        {locationList?.data?.states?.map(
                          (state: any, i: number) => {
                            return (
                              <span
                                className="badge badge-light-primary fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2"
                                key={i}
                              >
                                {state.name}
                              </span>
                            );
                          }
                        )}
                        {locationList?.data?.cities?.map(
                          (city: any, i: number) => {
                            return (
                              <span
                                className="badge badge-light-primary fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2"
                                key={i}
                              >
                                {city.name}
                              </span>
                            );
                          }
                        )}
                      </span>
                      {!locationList?.data?.cities.length &&
                        !locationList?.data?.states.length &&
                        !locationList?.data?.countries.length && <span>-</span>}
                    </div>
                  </div>
                  <div className="row mb-7">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Primary Keywords
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">
                        {brandInfo?.res?.data?.primary_keyword?.map(
                          (pKey: any, i: any) => (
                            <span className="" key={i}>
                              <span className="badge badge-light-primary fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2">
                                {pKey}
                              </span>
                            </span>
                          )
                        )}
                        {brandInfo?.res?.data?.primary_keyword.length == 0 &&
                          "-"}
                      </span>
                    </div>
                  </div>
                  <div className="row mb-7">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Secondary Keywords
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">
                        {brandInfo?.res?.data?.secondary_keyword?.map(
                          (sKey: any, i: any) => (
                            <span className="" key={i}>
                              <span className="badge badge-light-primary fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2">
                                {sKey}
                              </span>
                            </span>
                          )
                        )}
                        {brandInfo?.res?.data?.secondary_keyword == 0 && "-"}
                      </span>
                    </div>
                  </div>
                  <div className="row mb-7">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Business Description
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">
                        {brandInfo?.res?.data?.aiDesription}
                      </span>
                      {!brandInfo?.res?.data?.aiDesription && <span>-</span>}
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    locationList: state.getUserLocationReducer.userLocationList,
    error: state.getUserLocationReducer.error,
    loading: state.getUserLocationReducer.loading,
    postLocationRes: state.addLocationReducer,
    brandInfo: state.addBrandInfoReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBrandInfo: (id?: any) => dispatch(getBrandInfoAction(id && id)),
    getUserLocation: (id?: any) => dispatch(getUserLocationAction(id && id)),
    postLocation: (data: any, callback: any, id?: any) =>
      dispatch(addLocationAction(data, callback, id && id)),
    addBrandInfo: (data: any, callback: Function, id?: any) =>
      dispatch(addBrandInfoAction(data, callback, id && id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Demographics);
