import { ErrorMessage, Field, FieldArray, useFormikContext } from "formik";
import { KTSVG } from "../../../../_metronic/helpers";
import clsx from "clsx";
import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router";
import { CategoryCard } from "./categoryCard";
import { setSlug } from "@src/app/helpers/helperFunction";
import { ON_BOARDING } from "@src/app/helpers/RoutesConstant";

export interface props {
  values: any;
  errors: any;
  businessType?: any;
  setFieldValue: any;
  touched: any;
}

const Step3: React.FC<props> = ({
  values,
  businessType,
  setFieldValue,
  errors,
}) => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.includes(ON_BOARDING)) {
      focusInputOnAdd("category-name");
    }
  }, []);

  const focusInputOnAdd = (id: string) => {
    const productInputs = document.querySelectorAll(`input[id^="${id}"]`);
    const newInput: any = productInputs[productInputs.length - 1];
    if (newInput) {
      newInput.focus();
    }
  };

  return (
    <>
      <div className="rounded-3  p-4 mb-6 bg-light">
        <div className="notice d-flex rounded mt-2 mb-6">
          <i className="ki-duotone ki-design-1 fs-2tx text-primary"></i>
          <div className="d-flex flex-stack flex-grow-1 ">
            <div className=" fw-semibold">
              <div className="fs-6 text-gray-600 fw-semibold">
                Kindly refer to the provided examples while entering your
                product details.
              </div>
            </div>
          </div>
        </div>
        <CategoryCard />
      </div>

      <FieldArray
        name={`proArr`}
        render={({ remove, push }) => (
          <div>
            {values?.proArr?.map((detail: any, index: any) => (
              <div
                className={` mb-6 align-items-end border rounded p-4 position-relative `}
                key={index}
              >
                <div className="mb-6 row">
                  {
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Business Category Name
                    </label>
                  }
                  <div className=" col-lg-8">
                    <Field
                      type={"text"}
                      name={`proArr.${index}.categoryName`}
                      className={clsx("form-control form-control-solid")}
                      placeholder={"Business Category Name"}
                      id={`category-name-${index}`}
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name={`proArr.${index}.categoryName`}
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>

                <FieldArray
                  name={`proArr.${index}.products`}
                  render={({ insert, remove, push }) => (
                    <div className="row">
                      {values?.proArr[index].products.map(
                        (det: any, i: any) => (
                          <div className={` mb-4 align-items-end `} key={i}>
                            <div className="row justify-content-end">
                              {i == 0 && (
                                <label className=" col-form-label fw-bold fs-6 required col-lg-4">
                                  {`${
                                    values?.brandInfo?.businessType ||
                                    businessType
                                  }`}{" "}
                                  Name
                                </label>
                              )}
                              <div className={"col-lg-8"}>
                                <div className={"d-flex"}>
                                  <Field
                                    id={`product-name-${index}-${i}`}
                                    type={"text"}
                                    name={`proArr.${index}.products.${i}.productName`}
                                    className={clsx(
                                      " form-control form-control-solid "
                                    )}
                                    placeholder={`${
                                      values?.brandInfo?.businessType ||
                                      businessType
                                    } Name`}
                                    onChange={(e: any) => {
                                      setFieldValue(
                                        `proArr.${index}.products.${i}.productName`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `proArr.${index}.products.${i}.productPageTitle`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `proArr.${index}.products.${i}.productPageSlug`,
                                        setSlug(e.target.value)
                                      );
                                    }}
                                  />
                                  {i !== 0 && (
                                    <div className="col-lg-1">
                                      <button
                                        type="button"
                                        className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger  w-100`}
                                        onClick={() => remove(i)}
                                      >
                                        <KTSVG
                                          path="/media/icons/duotune/general/gen040.svg"
                                          className={`svg-icon-muted svg-icon-2hx`}
                                        />
                                      </button>
                                    </div>
                                  )}
                                </div>
                                <div className="fv-plugins-message-container">
                                  <ErrorMessage
                                    name={`proArr.${index}.products.${i}.productName`}
                                    component="div"
                                    className="fv-help-block"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      )}

                      {!detail.isParentCategory && (
                        <div className="d-flex justify-content-end mt-2">
                          <button
                            type="button"
                            className="btn btn-light btn-sm btn-active-light-primary"
                            onMouseDown={() => {
                              if (!errors.hasOwnProperty("proArr")) {
                                push({
                                  productName: "",
                                });
                                setTimeout(() => {
                                  focusInputOnAdd(`product-name-${index}`);
                                }, 0);
                              }
                              // if (errors.hasOwnProperty("proArr")) {
                              //   if (
                              //     errors?.proArr[index]?.products?.findIndex(
                              //       (x: any) => x == null || x == undefined
                              //     ) == undefined
                              //   ) {
                              //     push({
                              //       productName: "",
                              //     });
                              //     setTimeout(() => {
                              //       focusInputOnAdd(`product-name-${index}`);
                              //     }, 0);
                              //   }
                              // } else {
                              //   push({
                              //     productName: "",
                              //   });
                              //   setTimeout(() => {
                              //     focusInputOnAdd(`product-name-${index}`);
                              //   }, 0);
                              // }
                            }}
                          >
                            <KTSVG
                              path="/media/icons/duotune/arrows/arr075.svg"
                              className="svg-icon-2"
                            />
                            Add{" "}
                            {`${
                              values?.brandInfo?.businessType || businessType
                            }`}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                />

                {index !== 0 && (
                  <button
                    type="button"
                    className={`col-lg-1 btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger position-absolute `}
                    style={{ top: "-15px", right: "-19px" }}
                    onClick={() => remove(index)}
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen040.svg"
                      className="svg-icon-muted svg-icon-2hx"
                    />
                  </button>
                )}
              </div>
            ))}

            <div className={`d-flex justify-content-start mt-2`}>
              <button
                type="button"
                className="btn btn-light btn-sm btn-active-light-primary"
                onMouseDown={() => {
                  if (!errors.hasOwnProperty("proArr")) {
                    push({
                      categoryName: "",
                      products: [{ productName: "" }],
                    });
                    setTimeout(() => {
                      focusInputOnAdd("category-name");
                    }, 0);
                  }
                }}
              >
                <KTSVG
                  path="/media/icons/duotune/arrows/arr075.svg"
                  className="svg-icon-2"
                />
                Add Category
              </button>
            </div>
          </div>
        )}
      />
    </>
  );
};

export default Step3;
