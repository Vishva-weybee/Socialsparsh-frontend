import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import Select from "react-select";
import makeAnimated from "react-select/animated";
import { getLocationAction } from "../../../reducers/onBoardingReducers/onboardingAction";
import Loader from "../../commomComponent/common/Loader";
import { ErrorMessage, Field, useFormikContext } from "formik";
import clsx from "clsx";
import * as Yup from "yup";
import Ai from "../../commomComponent/common/Ai";
import { GENERATE_KEYWORDS } from "@src/app/helpers/config";
import AddKeyword from "../../commomComponent/common/AddKeyword";
import { getBusinessCatAction } from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
import useAutosizeTextArea from "@src/app/hooks/useAutoSizeTextarea";
import TextArea from "../../commomComponent/common/TextArea";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DraggingStyle,
  NotDraggingStyle,
} from "react-beautiful-dnd";
import { isEmpty } from "lodash";

export interface props {
  setFieldValue: any;
  values: any;
  getLocation: Function;
  loading: boolean;
  locationList: any;
  getBusinessCat: Function;
  businessCat: any;
  setErrors: any;
}

const Step4: React.FC<props> = ({
  locationList,
  getLocation,
  loading,
  setFieldValue,
  values,
  businessCat,
}) => {
  const location: any = [];
  const { setTouched } = useFormikContext();
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  useAutosizeTextArea(textAreaRef.current, values?.brandInfo?.aiDesription);
  const [isDragging, setIsDragging] = useState(false);
  const keyword = {
    pKeyword: values?.brandInfo?.primary_keyword,
    sKeyword: values?.brandInfo?.secondary_keyword,
  };
  const [allowDrag, setAllowDrag] = useState<boolean>(true);

  const onDelete: any = (keyword: any, i: any) => {
    const parent: any = document.querySelector(
      `[data-id='${keyword}']`
    )?.parentNode;

    if (parent.id == "skey") {
      setFieldValue(
        `brandInfo.sKeywords`,
        values?.brandInfo?.sKeywords?.filter((item: any) => item != keyword)
      ).then(() => document.querySelector(`[data-id='${keyword}']`)?.remove());
    } else if (parent.id == "pkey") {
      setFieldValue(
        `brandInfo.pKeywords`,
        values?.brandInfo?.pKeywords?.filter((item: any) => item != keyword)
      ).then(() => document.querySelector(`[data-id='${keyword}']`)?.remove());
    }
  };

  if (Object.keys(locationList)?.length > 0) {
    location?.push(
      ...locationList?.countries,
      ...locationList?.cities,
      ...locationList?.states
    );
  }

  const validatePrimaryKeyword = Yup.object().shape({
    primaryKeyword: Yup.string().required("Required"),
  });

  const validateSecondaryKeyword = Yup.object().shape({
    secondaryKeyword: Yup.string().required("Required"),
  });

  const handleKeywords = async (e: any, aiTags: string[]) => {
    setAllowDrag(false);
    let selected: string[] = [];
    for (const [index, item] of aiTags.entries()) {
      const trimmed = item.replace("#", "");
      selected.push(trimmed);
      setFieldValue("brandInfo.keywords", [...selected]);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
    setAllowDrag(true);
  };

  const reorder = (list: string[], startIndex: number, endIndex: number) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    return result;
  };

  const move = (
    source: string[],
    destination: string[],
    droppableSource: any,
    droppableDestination: any
  ) => {
    const sourceClone = Array.from(source);
    const destClone = Array.from(destination);
    const [removed] = sourceClone.splice(droppableSource.index, 1);

    destClone.splice(droppableDestination.index, 0, removed);

    const result: any = {};
    result[droppableSource.droppableId] = sourceClone;
    result[droppableDestination.droppableId] = destClone;

    return result;
  };

  const onDragEnd = (result: any) => {
    setIsDragging(false);
    const { source, destination } = result;

    // dropped outside the list
    if (!destination) {
      return;
    }
    const sInd = source.droppableId;
    let tempState = values.brandInfo[sInd];
    const dInd = destination.droppableId;
    let destState = values.brandInfo[dInd];

    if (sInd === dInd) {
      const items = reorder(tempState, source.index, destination.index);
      setFieldValue(`brandInfo.${sInd}`, items);
    } else {
      const result = move(tempState, destState, source, destination);
      setFieldValue("brandInfo", { ...values.brandInfo, ...result });
    }
  };

  const getItemStyle = (dragging: boolean) =>
    dragging
      ? {
          border: "1px dashed #c5c5c5",
        }
      : {};

  function getStyle(
    style: DraggingStyle | NotDraggingStyle | undefined,
    snapshot: any
  ) {
    if (!snapshot.isDropAnimating) {
      return { ...style };
    }
    // patching the existing style
    return {
      ...style,
      transitionDuration: `0.01s`,
    };
  }

  useEffect(() => {
    getLocation();
  }, []);

  useEffect(() => {
    setTouched({
      siteOneLineDescription: false,
      aiDesription: false,
      secondary_keyword: false,
      primary_keyword: false,
      location: false,
    });
  }, []);
  return (
    <>
      {loading ? (
        <Loader style={{ minHeight: "70vh" }} />
      ) : (
        <>
          {/* Business in one line */}
          <div className="mb-6 row">
            <label className="col-lg-4 col-form-label fw-bold fs-6 required">
              Explain your business in one line
            </label>

            <div className=" col-lg-8">
              <Field
                type={"text"}
                name={`brandInfo.siteOneLineDescription`}
                className={clsx("form-control form-control-solid")}
                placeholder={
                  "Summarize your business, What's your business about?"
                }
              />
              <div className="fv-plugins-message-container">
                <ErrorMessage
                  name={`brandInfo.siteOneLineDescription`}
                  component="div"
                  className="fv-help-block"
                />
              </div>
            </div>
          </div>
          {/* Location */}
          <div className="row mb-6">
            <label className=" col-lg-4 col-form-label fw-bold fs-6 required">
              Business Locations
            </label>
            <div className="col-lg-8">
              <Select
                isMulti
                defaultValue={values?.location}
                controlShouldRenderValue={false}
                value={values?.location}
                placeholder="Where do you serve?"
                options={location?.map((x: any) => {
                  return { ...x, label: x.name, value: x.name };
                })}
                onChange={(selected: any) => {
                  setFieldValue(`location`, selected);
                }}
                name={`location`}
              />
              <div className="fv-plugins-message-container">
                <ErrorMessage
                  name={`location`}
                  component="div"
                  className="fv-help-block"
                />
              </div>
            </div>
          </div>
          {/* Selected Location */}
          {values?.location?.length > 0 && (
            <div className="mb-6">
              <div className="card bg-light">
                <div className="card-body p-md-6 p-4">
                  {values?.location?.map((loc: any, i: number) => {
                    return (
                      <span
                        className="badge badge-white fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2"
                        style={{ color: "#ae02d4" }}
                        key={i}
                      >
                        {loc.name}
                        <span
                          className="cursor-pointer"
                          onClick={() => {
                            let updatedValues = values?.location?.filter(
                              (x: any, index: number) => i !== index
                            );
                            setFieldValue(`location`, updatedValues);
                          }}
                        >
                          <i className="fa-solid fa-xmark ms-4" />
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          {/* Keyword */}
          <div className="mb-6 row">
            <label className="col-lg-4 col-form-label fw-bold fs-6">
              Suggested Keywords
            </label>
            <div className="col-lg-8 d-flex justify-content-start align-items-center h-55px">
              <Ai
                callback={handleKeywords}
                dataLossConfirm={false}
                style={{}}
                dataUrl={GENERATE_KEYWORDS}
                data={{
                  // context: "SEO optimized Meta Keywords",
                  one_line_explain: values?.brandInfo?.siteOneLineDescription,
                  // company_type: values?.brandInfo?.businessType,
                  // company_name: values?.brandInfo?.companyName,
                  number_of_keywords: 15,
                  location:
                    values?.location?.length > 0
                      ? values?.location?.map((loc: any) => loc.name).join(", ")
                      : "",
                  // business_operations:
                  //   businessCat.data?.length > 0
                  //     ? businessCat.data.map((cat: any) => {
                  //         return {
                  //           operationsName: cat.categoryName,
                  //           operationsItems: cat.products.map(
                  //             (item: any) => item.productName
                  //           ),
                  //         };
                  //       })
                  //     : values?.proArr?.length > 0
                  //     ? values.proArr.map((cat: any) => {
                  //         return {
                  //           operationsName: cat.categoryName,
                  //           operationsItems: cat.products.map(
                  //             (item: any) => item.productName
                  //           ),
                  //         };
                  //       })
                  //     : [],
                  p_keywords: [
                    ...values?.brandInfo?.primary_keyword,
                    ...values?.brandInfo?.pKeywords,
                    ...values?.brandInfo?.secondary_keyword,
                    ...values?.brandInfo?.sKeywords,
                  ].join(", "),
                }}
                isValidationNeeded={
                  values?.brandInfo?.siteOneLineDescription === "" ||
                  values?.brandInfo?.siteOneLineDescription === null ||
                  values?.location === undefined ||
                  values?.location?.length === 0
                }
                validateCallback={() => {
                  setTouched({
                    location: true,
                    brandInfo: { siteOneLineDescription: true },
                  });
                }}
              />
              <span className="ms-5 text-muted fw-semibold">
                Click to generate keywords
              </span>
            </div>
          </div>
          <DragDropContext
            onDragEnd={onDragEnd}
            onDragStart={() => setIsDragging(true)}
          >
            <div className="draggable-zone">
              <Droppable droppableId="keywords">
                {(provided, snapshot) => (
                  <div>
                    {values?.brandInfo?.keywords?.length > 0 && (
                      <div className="mb-6 row">
                        <div className="card d-flex">
                          <div
                            className=" card-body p-md-6 p-4 rounded bg-light draggable"
                            id="key"
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                          >
                            {values?.brandInfo?.keywords?.map(
                              (keyword: any, i: number) => {
                                return (
                                  <Draggable
                                    draggableId={i + "200"}
                                    index={i}
                                    key={i}
                                  >
                                    {(provided, snapshot) => (
                                      <div
                                        className={`badge badge-white fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2 submenu draggable-handle ${
                                          allowDrag ? "" : "pointer-events-none"
                                        } `}
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        style={getStyle(
                                          provided.draggableProps.style,
                                          snapshot
                                        )}
                                        key={i}
                                      >
                                        <span style={{ color: "#ae02d4" }}>
                                          {keyword}
                                          <span
                                            className="no-drag cursor-pointer remove-icon"
                                            onClick={() => {
                                              onDelete(keyword, i);
                                            }}
                                          >
                                            <i className="fa-solid fa-xmark ms-4" />
                                          </span>
                                        </span>
                                      </div>
                                    )}
                                  </Draggable>
                                );
                              }
                            )}
                            {/* {provided.placeholder} */}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
              <div className="row mb-6">
                <div className="col-lg-6 mb-lg-0 mb-6">
                  <Droppable droppableId={`pKeywords`}>
                    {(provided, snapshot) => (
                      <div
                        style={getItemStyle(snapshot.isDraggingOver)}
                        className={`p-md-6 p-4 rounded bg-light ${
                          snapshot.isDraggingOver &&
                          "border-primary bg-white border-dashed"
                        }`}
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                      >
                        <div className="d-flex justify-content-between flex-column flex-md-row">
                          <label className="col-form-label fw-bold fs-6 pt-0 required">
                            Primary Keywords
                          </label>
                          <span className="text-muted fs-7 fw-semibold">
                            Drag primary keywords here
                          </span>
                        </div>
                        <div
                          style={{
                            marginBottom: snapshot.isDraggingOver ? "50px" : 0,
                          }}
                        >
                          {values?.brandInfo?.pKeywords?.map(
                            (keyword: any, i: any) => {
                              return (
                                <Draggable
                                  draggableId={i + "500"}
                                  index={i}
                                  key={i}
                                >
                                  {(provided, snapshot) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      className="badge badge-white fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2"
                                      style={getStyle(
                                        provided.draggableProps.style,
                                        snapshot
                                      )}
                                    >
                                      <span
                                        key={i}
                                        style={{ color: "#ae02d4" }}
                                      >
                                        {keyword}
                                        <span
                                          className="cursor-pointer"
                                          onClick={() => {
                                            setFieldValue(
                                              `brandInfo.pKeywords`,
                                              values?.brandInfo?.pKeywords?.filter(
                                                (x: any, index: number) =>
                                                  i !== index
                                              )
                                            );
                                            setFieldValue(
                                              `brandInfo.keywords`,
                                              [
                                                ...values?.brandInfo?.keywords,
                                                keyword,
                                              ]
                                            );
                                          }}
                                        >
                                          <i className="fa-solid fa-xmark ms-4"></i>
                                        </span>
                                      </span>
                                    </div>
                                  )}
                                </Draggable>
                              );
                            }
                          )}
                        </div>

                        <div className="my-5">
                          {values?.brandInfo?.primary_keyword?.map(
                            (keyword: any, i: any) => {
                              return (
                                <div className="badge badge-white fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2">
                                  <span key={i} style={{ color: "#ae02d4" }}>
                                    {keyword}
                                    <span
                                      className="cursor-pointer"
                                      onClick={() => {
                                        setFieldValue(
                                          `brandInfo.primary_keyword`,
                                          values?.brandInfo?.primary_keyword?.filter(
                                            (x: any, index: number) =>
                                              i !== index
                                          )
                                        );
                                      }}
                                    >
                                      <i className="fa-solid fa-xmark ms-4"></i>
                                    </span>
                                  </span>
                                </div>
                              );
                            }
                          )}
                        </div>
                        <AddKeyword
                          validationSchema={validatePrimaryKeyword}
                          initialValues={{
                            primaryKeyword: "",
                          }}
                          placeholder={"Primary Keyword"}
                          fieldValue={keyword.pKeyword}
                          fieldName="brandInfo.primary_keyword"
                          setFieldValue={setFieldValue}
                        />
                      </div>
                    )}
                  </Droppable>
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name={`brandInfo.primary_keyword`}
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <Droppable droppableId={`sKeywords`}>
                    {(provided, snapshot) => (
                      <div
                        style={getItemStyle(snapshot.isDraggingOver)}
                        className={`p-md-6 p-4 rounded bg-light ${
                          snapshot.isDraggingOver &&
                          "border-primary bg-white border-dashed"
                        }`}
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                      >
                        <div className=" d-flex justify-content-between flex-column flex-md-row">
                          <label className="col-form-label fw-bold fs-6 pt-0 required">
                            Secondary Keywords
                          </label>
                          <span className="text-muted fs-7 fw-semibold">
                            Drag secondary keywords here
                          </span>
                        </div>

                        <div
                          style={{
                            marginBottom: snapshot.isDraggingOver ? "50px" : 0,
                          }}
                        >
                          {values?.brandInfo?.sKeywords?.map(
                            (keyword: any, i: any) => {
                              return (
                                <Draggable
                                  draggableId={i + "100"}
                                  index={i}
                                  key={i}
                                >
                                  {(provided, snapshot) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      className="badge badge-white fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2"
                                      style={getStyle(
                                        provided.draggableProps.style,
                                        snapshot
                                      )}
                                    >
                                      <span
                                        key={i}
                                        style={{ color: "#ae02d4" }}
                                      >
                                        {keyword}
                                        <span
                                          className="cursor-pointer"
                                          onClick={() => {
                                            setFieldValue(
                                              `brandInfo.sKeywords`,
                                              [
                                                ...values?.brandInfo?.sKeywords?.filter(
                                                  (x: any, index: number) =>
                                                    i !== index
                                                ),
                                              ]
                                            );
                                            setFieldValue(
                                              `brandInfo.keywords`,
                                              [
                                                ...values?.brandInfo?.keywords,
                                                keyword,
                                              ]
                                            );
                                          }}
                                        >
                                          <i className="fa-solid fa-xmark ms-4" />
                                        </span>
                                      </span>
                                    </div>
                                  )}
                                </Draggable>
                              );
                            }
                          )}
                          {/* {provided.placeholder} */}
                        </div>

                        <div className="my-5">
                          {values?.brandInfo?.secondary_keyword?.map(
                            (keyword: any, i: any) => {
                              return (
                                <div className="badge badge-white fw-bolder px-md-4 py-md-3 px-3 py-2 me-2 my-2">
                                  <span key={i} style={{ color: "#ae02d4" }}>
                                    {keyword}
                                    <span
                                      className="cursor-pointer"
                                      onClick={() => {
                                        setFieldValue(
                                          `brandInfo.secondary_keyword`,
                                          [
                                            ...values?.brandInfo?.secondary_keyword?.filter(
                                              (x: any, index: number) =>
                                                i !== index
                                            ),
                                          ]
                                        );
                                      }}
                                    >
                                      <i className="fa-solid fa-xmark ms-4" />
                                    </span>
                                  </span>
                                </div>
                              );
                            }
                          )}
                        </div>
                        <AddKeyword
                          validationSchema={validateSecondaryKeyword}
                          initialValues={{
                            secondaryKeyword: "",
                          }}
                          placeholder={"Secondary Keyword"}
                          fieldValue={keyword.sKeyword}
                          fieldName="brandInfo.secondary_keyword"
                          setFieldValue={setFieldValue}
                        />
                      </div>
                    )}
                  </Droppable>
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name={`brandInfo.secondary_keyword`}
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </DragDropContext>
          {/* Description */}
          <div className="mb-6 row">
            <label className="col-lg-4 col-form-label fw-bold fs-6 required">
              Business Description
            </label>

            <div className="col-lg-8">
              <div style={{ position: "relative" }}>
                <TextArea
                  name="brandInfo.aiDesription"
                  placeholder="Click on AI button to generate business description"
                  id="business_desc"
                  className="form-control editable form-control-solid"
                  style={{ minHeight: "100px" }}
                />
                <Ai
                  targetId="business_desc"
                  callback={(e: string) =>
                    setFieldValue("brandInfo.aiDesription", e)
                  }
                  dataLossConfirm={!isEmpty(values?.brandInfo?.aiDesription)}
                  style={{ bottom: 0, right: 10, position: "absolute" }}
                  data={{
                    context_key: "shortbusinessdata",
                    context: "short Business Description",
                    one_line_explain: values?.brandInfo?.siteOneLineDescription,
                    // company_type: values?.brandInfo?.businessType + " Based",
                    // company_name: values?.brandInfo?.companyName,
                    total_number_of_words: 100,
                    keywords:
                      values?.brandInfo?.primary_keyword?.length > 0 ||
                      values?.brandInfo?.pKeywords?.length > 0
                        ? [
                            ...values?.brandInfo?.primary_keyword,
                            ...values?.brandInfo?.pKeywords,
                          ]?.join(", ")
                        : "",
                    secondary_keywords:
                      values?.brandInfo?.secondary_keyword?.length > 0 ||
                      values?.brandInfo?.sKeywords?.length > 0
                        ? [
                            ...values?.brandInfo?.secondary_keyword,
                            ...values?.brandInfo?.sKeywords,
                          ]?.join(", ")
                        : "",
                    location:
                      values?.location?.length > 0
                        ? values?.location
                            .map((item: any) => item.name)
                            .join(", ")
                        : "",
                    number_of_paragraphs: 1,
                  }}
                  previewEdit={false}
                  isValidationNeeded={
                    !values?.location?.length ||
                    ![
                      ...values?.brandInfo?.secondary_keyword,
                      ...values?.brandInfo?.sKeywords,
                    ]?.length ||
                    ![
                      ...values?.brandInfo?.primary_keyword,
                      ...values?.brandInfo?.pKeywords,
                    ]?.length
                  }
                  validateCallback={() => {
                    setTouched({
                      location: true,
                      brandInfo: {
                        secondary_keyword: true,
                        primary_keyword: true,
                        siteOneLineDescription: true,
                        pKeywords: true,
                        sKeywords: true,
                      },
                    });
                  }}
                />
              </div>

              <div className="fv-plugins-message-container">
                <ErrorMessage
                  name={`brandInfo.aiDesription`}
                  component="div"
                  className="fv-help-block"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    locationList: state.getLocationReducer.res,
    loading: state.getLocationReducer.loading,
    businessCat: state.getBusinessCatReducer.businessCat,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getLocation: () => dispatch(getLocationAction()),
    getBusinessCat: () => {
      dispatch(getBusinessCatAction());
    },
  };
};

const connetComponent = connect(mapStateToProps, mapDispatchToProps)(Step4);
export default connetComponent;
