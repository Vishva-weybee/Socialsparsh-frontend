import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Loader from "../../commomComponent/common/Loader";
import {
  showToastMessageSuccess,
  useScreenWidth,
} from "../../../helpers/helperFunction";
import { getBusinessCatAction } from "../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { Form, Formik } from "formik";
import { CANCEL, PLEASE_WAIT, SUBMIT } from "../../../helpers/GlobalConstants";
import { addBusinessCatAction } from "../../../reducers/onBoardingReducers/onboardingAction";
import Step3 from "../onBoardingForm/Step3";
import { useParams } from "react-router";
import * as Yup from "yup";
import { useAuth } from "../../auth";
export interface props {
  businessCat: any;
  details: any;
  getBusinessCat: Function;
  loading: any;
  postBusinessCat: Function;
  postBusCatRes: any;
  brandInfo: any;
}
const BusinessCat: React.FC<props> = ({
  businessCat,
  getBusinessCat,
  details,
  loading,
  postBusCatRes,
  postBusinessCat,
  brandInfo,
}) => {
  const screenWidth = useScreenWidth();
  const { id } = useParams();
  const { currentUser, logout } = useAuth();
  const [showEdit, setShowEdit] = useState<any>();
  const [isUser, setIsUser] = useState(localStorage.getItem("role") === "User");
  const [submitCount, setSubmitCount] = useState(0);
  useEffect(() => {
    setIsUser(localStorage.getItem("role") === "User");
  }, [currentUser]);

  useEffect(() => {
    if (id) {
      getBusinessCat(id);
    } else {
      getBusinessCat();
    }
  }, []);

  const validationSchema = Yup.object().shape({
    proArr: Yup.array().of(
      Yup.object().shape({
        categoryName: Yup.string()
          .trim()
          .required("Business Category Name is required"),
        products: Yup.array().of(
          Yup.object().shape({
            productName: Yup.string()
              .trim()
              .required(
                `${
                  (JSON.stringify(details) !== "{}" &&
                    details?.brandInfo?.find(
                      (det: any) => det.brandField == "Business Type"
                    ).value) ||
                  "Business Category"
                } Name is required`
              ),
          })
        ),
      })
    ),
  });

  const onSubmit = (values: any) => {
    postBusinessCat(
      values.proArr,
      () => {
        setShowEdit(false);
        showToastMessageSuccess(
          `${
            JSON.stringify(details) !== "{}" &&
            details?.brandInfo?.find(
              (det: any) => det.brandField == "Business Type"
            ).value
          } Details Submitted Successfully `
        );
        getBusinessCat(id && id);
      },
      id && id
    );
  };

  const focusInputWithError = (id: string) => {
    const input: any = document.querySelector(`input[id^="${id}"]`);
    if (input) {
      input.focus();
    }
  };

  return (
    <div className={`card mt-0 mt-sm-5 ${id ? "mb-10" : ""}`}>
      <div className="card-header align-items-center px-5">
        <div className="card-title m-0">
          <h3 className="fw-bold m-0">
            {isUser
              ? (JSON.stringify(details) !== "{}" &&
                  details?.brandInfo?.find(
                    (det: any) => det.brandField == "Business Type"
                  ).value + "s") ||
                "Business Category"
              : brandInfo?.data?.businessType || "Business Category"}
          </h3>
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
              initialValues={{ proArr: businessCat.data }}
              onSubmit={onSubmit}
              enableReinitialize
              validationSchema={validationSchema}
              validateOnBlur={false}
              validateOnChange={submitCount > 0 ? true : false}
            >
              {({
                values,
                setFieldValue,
                resetForm,
                errors,
                touched,
                handleSubmit,
              }) => (
                <Form>
                  <Step3
                    touched={touched}
                    values={values}
                    errors={errors}
                    businessType={
                      JSON.stringify(details) !== "{}" &&
                      details?.brandInfo?.find(
                        (det: any) => det.brandField == "Business Type"
                      )?.value
                    }
                    setFieldValue={setFieldValue}
                  />
                  <div className="d-flex justify-content-end align-items-center gap-5 add-post-card pt-12">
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
                        onMouseDown={() => handleSubmit()}
                        onTouchStart={() => handleSubmit()}
                        onClick={() => {
                          if (errors.hasOwnProperty("proArr")) {
                            const errArr = JSON.parse(
                              JSON.stringify(errors.proArr)
                            );

                            const catIndex = JSON.parse(
                              JSON.stringify(errors.proArr)
                            ).findIndex((x: any) => x !== null);

                            if (errArr[catIndex]?.categoryName) {
                              focusInputWithError(`category-name-${catIndex}`);
                            } else {
                              const parentIndex = errArr[
                                catIndex
                              ].products.findIndex((x: any) => x !== null);

                              focusInputWithError(
                                `product-name-${catIndex}-${parentIndex}`
                              );
                            }
                          }
                          setSubmitCount(submitCount + 1);
                        }}
                        disabled={postBusCatRes.loading}
                      >
                        {postBusCatRes.loading ? PLEASE_WAIT : SUBMIT}
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </>
      ) : (
        <div className="card-body p-5">
          {loading ? (
            <Loader />
          ) : (
            <>
              {businessCat?.data?.length > 0 ? (
                <div className="row">
                  {businessCat?.data?.map((cat: any, i: any) => (
                    <div className="col-md-4 mb-6" key={i}>
                      <div
                        className="card card-flush h-md-100 "
                        style={{ background: "#f4f7f9" }}
                      >
                        <div className="card-header border-0">
                          <div className="card-title">
                            <h2>{cat.categoryName}</h2>
                          </div>
                        </div>
                        <div className="card-body pt-1">
                          <div className="text-gray-600">
                            {cat.products.length
                              ? cat?.products?.map(
                                  (product: any, index: any) => (
                                    <div
                                      className="py-2 align-items-center d-flex"
                                      key={index}
                                    >
                                      <span className="bullet bg-primary me-3"></span>
                                      <span>{product.productName}</span>
                                    </div>
                                  )
                                )
                              : "No Products Added"}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="row card-body g-6 g-xl-9">
                  <div className="card-title">
                    <h6>No Record Found</h6>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
    // </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    businessCat: state.getBusinessCatReducer.businessCat,
    error: state.getBusinessCatReducer.error,
    loading: state.getBusinessCatReducer.loading,
    details: state.loginDetailsReducer.data,

    postBusCatRes: state.addBusinessCatReducer,

    brandInfo: state.addBrandInfoReducer.res,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBusinessCat: (id?: any) => {
      dispatch(getBusinessCatAction(null, id && id));
    },
    postBusinessCat: (data: any, callback: Function, id?: any) =>
      dispatch(addBusinessCatAction(data, callback, id && id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(BusinessCat);
