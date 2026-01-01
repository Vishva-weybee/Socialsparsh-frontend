import { Field, Form, Formik, FormikErrors, FormikValues } from "formik";
import { useState } from "react";
import { FC, useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Customize from "./Customize";
import { getHtmlString, getPlaceholder } from "../helper";
import Preview from "../PreviewComponents/Preview";
import {
  trimObjectStrings,
  useScreenWidth,
} from "../../../../helpers/helperFunction";
import {
  addCardData,
  getCardData,
  getCopyCardData,
  updateCardData,
} from "../../../../reducers/cardReducers/cardAction";
import {
  adminRelativePath,
  cardRelativePath,
} from "../../../../helpers/relativePath";
import { CARD_LISTING } from "../../../../helpers/RoutesConstant";
// @ts-ignore
import { getFont } from "../../../../reducers/socialReducers/template/templateAction";
import WebFont from "webfontloader";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";
import { Title } from "../../../commomComponent/common/Title";
import "react-toastify/dist/ReactToastify.css";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { getBrandInfoAction } from "../../../../reducers/onBoardingReducers/onboardingAction";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import CardName from "./CardName";
import CustomLinks from "./CustomLinks";
import CustomSection from "./CustomSection";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "react-beautiful-dnd";
import Loader from "@src/app/components/commomComponent/common/Loader";
import CardHeader from "./CardHeader";
import { KTSVG } from "@src/_metronic/helpers";
import {
  CardFormValues,
  cardInitialValues,
  cardValidationSchema,
  createCardProps,
  focusInputWithErr,
  getCardComponent,
  getError,
  handleScrollToElement,
} from "../cardVariables";
import { toast } from "react-toastify";

const CreateCard: FC<createCardProps> = ({
  addCardDataDispatch,
  getCardData,
  updateCardData,
  fontListData,
  getFontDispatch,
  cardInfo,
  getBrandInformationDispatch,
  brandInfo,
  loading,
  getCopyCardData
}) => {
  const params = useParams();

  const isCopyMode = location.pathname.includes('/copy-card/');
  const width = useScreenWidth();
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("role") === "Admin";
  const [isOpen, setIsOpen] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  function closeModal() {
    setIsOpen(false);
  }

  const [isLimit, setIsLimit] = useState<boolean>(false);
  const [data, setData] = useState<CardFormValues>(cardInitialValues);
  const initialValues: CardFormValues = data;

  // to set company detail from brand information when brandInformation data is available
  useEffect(() => {
    if (brandInfo && !isCopyMode) {
      setData({
        ...data,
        companyName: brandInfo.companyName,
        companyEmail: brandInfo.email,
        companyPhoneNumber: brandInfo.mobileNumber,
        businessAddress: `${brandInfo?.address1}, ${brandInfo?.address2}, ${brandInfo?.address3}`,
        businessDescription: brandInfo.siteOneLineDescription,
        website: brandInfo.website,
        logoURL: brandInfo.companyLogo,
        colorCode: `#${brandInfo.brandColor}`,
      });
    }
  }, [brandInfo]);

  // get card info (if edit card) based on cardId from search params
  useEffect(() => {
    if (params.cardId && !isCopyMode) {
      getCardData(params.cardId);
    }
    else if(isCopyMode) {
      getCopyCardData(params.cardId)
    }
  }, [params.cardId]);

  // get Fonts API call & get brandInformation whenever component gets render
  useEffect(() => {
    if (!fontListData.fontList.data) {
      getFontDispatch();
    }
    if (params.cardId) return;
    getBrandInformationDispatch();
  }, []);

  // load google fonts
  useEffect(() => {
    if (fontListData.fontList.data) {
      WebFont.load({
        google: {
          families: fontListData.fontList.data.map((font: any) => font.name),
        },
      });
    }
  }, [fontListData.fontList.data]);

  const onDragEnd = (
    result: any,
    setFieldValue: Function,
    values: CardFormValues
  ) => {
    const newSeq = values.sequence.split(",");
    const [removed] = newSeq.splice(result.source.index, 1);
    newSeq.splice(result.destination.index, 0, removed);

    setFieldValue("sequence", newSeq.join());
  };

  if (loading || cardInfo?.loading || fontListData?.loading) {
    return <Loader fullScreen />;
  }

  const handleErrors = (
    errors: FormikErrors<FormikValues>,
    values: FormikValues
  ) => {
    let err = getError(errors);

    if (typeof err[1] == "object") {
      const errArr = JSON.parse(JSON.stringify(err[1]));
      const errElemIndex = errArr.findIndex((x: any) => x !== null);
      const errElemKey = Object.keys(errArr[errElemIndex])[0];

      const sectionId =
        err[0] == "socialMediaLinks" ? "2" : values[err[0]][errElemIndex].ref;

      manageAccordion(
        `[data-acc-btn-id="${sectionId}"]`,
        `[data-acc-id="${sectionId}"]`
      );

      if (err[0] == "customButtons") {
        if (errElemKey == "name") {
          focusInputWithErr(
            "input",
            `customButtons.${errElemIndex}.${errElemKey}`
          );
        } else {
          handleScrollToElement(`custom-buttons-${errElemIndex}`);
        }
      } else if (err[0] == "socialMediaLinks") {
        focusInputWithErr("input", `socialMediaLinks[${errElemIndex}].link`);
      } else if (err[0] == "customSection") {
        handleScrollToElement(`custom-section-${errElemIndex}`);
      }
    } else {
      const sectionId = err[0] == "companyName" ? "3" : "1";
      manageAccordion(
        `[data-acc-btn-id="${sectionId}"]`,
        `[data-acc-id="${sectionId}"]`
      );
      focusInputWithErr("input", `${err[0]}`);
    }
  };

  const addCustomSection = async (
    values: CardFormValues,
    setFieldValue: Function
  ) => {
    const seqArr = values.sequence.split(",");
    const sections: any = seqArr
      .map((x: string) => {
        if (isNaN(Number(x)) && x[0] == "S") {
          return Number(x[1]);
        }
      })
      .filter((x: number | undefined) => x != undefined);

    const sectionsClone = [...sections];
    const sortedSections = sectionsClone.sort((a: number, b: number) => a - b);

    await setFieldValue("customSection", [
      ...values.customSection,
      {
        id: 0,
        title: "",
        description: "",
        images: [],
        viewType: 1,
        ref: `S${sortedSections.length + 1}`,
      },
    ]);

    seqArr.splice(
      seqArr.indexOf(`S${sections[0]}`) + 1,
      0,
      `S${sortedSections.length + 1}`
    );

    await setFieldValue("sequence", `${seqArr.join(",")}`);

    setTimeout(() => {
      manageAccordion(
        `[data-acc-btn-id=S${sortedSections.length + 1}]`,
        `[data-acc-id=S${sortedSections.length + 1}]`
      );

      const input = document.getElementsByName(
        `customSection.${values.customSection.length}.title`
      );

      if (input) {
        input[0].focus();
      }
    }, 0);
  };

  const removeCustomSection = (
    values: CardFormValues,
    setFieldValue: Function,
    item: any,
    setTouched: Function,
    touched: any
  ) => {
    const seqArr = values.sequence.split(",");

    // Find Index of deleted section
    const index = values.customSection.findIndex(
      (sec: any) => sec.ref === item.ref
    );

    if (index > -1) {
      // Delete that section from customSection array
      const prevArr = values.customSection;
      prevArr.splice(index, 1);

      // Update customSection array in values
      setFieldValue(`customSection`, prevArr);
    }

    // Find Index of deleted ref
    const seqIndex = seqArr.indexOf(item.ref);

    if (seqIndex > -1) {
      // Delete that section from customSection array
      if (values.customSection.length == 0) {
        seqArr.splice(seqIndex, 1, "CS");
      } else {
        seqArr.splice(seqIndex, 1);
      }
      // Update sequence in values
      setFieldValue("sequence", seqArr.join());
      if (submitCount > 0) {
        const prevTouched = touched.customSection;
        prevTouched?.splice(index, 1);
        setTouched({ ...touched, customSection: prevTouched });
      }
    }
  };

  const addCustomButton = async (
    values: CardFormValues,
    setFieldValue: Function
  ) => {
    const seqArr = values.sequence.split(",");
    const buttons: any = seqArr
      .map((x: string) => {
        if (isNaN(Number(x)) && x[0] == "B") {
          return Number(x[1]);
        }
      })
      .filter((x: number | undefined) => x != undefined);

    const buttonsClone = [...buttons];
    const sortedButtons = buttonsClone.sort((a: number, b: number) => a - b);

    await setFieldValue("customButtons", [
      ...values.customButtons,
      {
        id: 0,
        name: "",
        link: "",
        type: "",
        file: "",
        fileName: null,
        buttonStyle: "1",
        ref: `B${sortedButtons.length + 1}`,
      },
    ]);

    seqArr.splice(
      seqArr.indexOf(`B${buttons[0]}`) + 1,
      0,
      `B${sortedButtons.length + 1}`
    );

    await setFieldValue("sequence", seqArr.join(","));

    setTimeout(() => {
      manageAccordion(
        `[data-acc-btn-id=B${sortedButtons.length + 1}]`,
        `[data-acc-id=B${sortedButtons.length + 1}]`
      );

      const input = document.getElementsByName(
        `customButtons.${values.customButtons.length}.name`
      );

      if (input) {
        input[0].focus();
      }
    }, 0);
  };

  const removeCustomButton = (
    values: CardFormValues,
    setFieldValue: Function,
    item: any,
    setTouched: Function,
    touched: any
  ) => {
    const seqArr = values.sequence.split(",");

    // Find Index of deleted section
    const index = values.customButtons.findIndex(
      (btn: any) => btn.ref === item.ref
    );

    if (index > -1) {
      // Delete that section from customSection array
      const prevArr = values.customButtons;
      prevArr.splice(index, 1);

      // Update customSection array in values
      setFieldValue(`customButtons`, prevArr);
    }

    // Find Index of deleted ref
    const seqIndex = seqArr.indexOf(item.ref);

    if (seqIndex > -1) {
      // Delete that section from seq array
      if (values.customButtons.length == 0) {
        seqArr.splice(seqIndex, 1, "CB");
      } else {
        seqArr.splice(seqIndex, 1);
      }

      // Update sequence in values
      setFieldValue("sequence", seqArr.join());
      // Mange Formik Touched
      if (submitCount > 0) {
        const prevTouched = touched.customButtons;
        prevTouched?.splice(index, 1);
        setTouched({ ...touched, customButtons: prevTouched });
      }
    }
  };

  const addFirstButton = async (
    x: string,
    values: CardFormValues,
    setFieldValue: Function
  ) => {
    const isButton = x == "CB";
    const oldReq = isButton ? "CB" : "CS";
    const newRef = isButton ? "B1" : "S1";
    const field = isButton ? "customButtons" : "customSection";
    const fieldValue = isButton
      ? [
          {
            id: 0,
            name: "",
            link: "",
            type: "",
            file: "",
            fileName: null,
            buttonStyle: "1",
            ref: `B1`,
          },
        ]
      : [
          {
            id: 0,
            title: "",
            description: "",
            images: [],
            viewType: 1,
            ref: `S1`,
          },
        ];

    // Set value
    await setFieldValue(field, fieldValue);

    // Set Sequence
    const seqArr = values.sequence.split(",");
    const seqIndex = seqArr.indexOf(oldReq);

    if (seqIndex > -1) {
      seqArr[seqIndex] = newRef;
      await setFieldValue("sequence", seqArr.join());
    }

    setTimeout(() => {
      const name = isButton ? "customButtons.0.name" : "customSection.0.title";

      manageAccordion(
        `[data-acc-btn-id=${isButton ? "B1" : "S1"}]`,
        `[data-acc-id=${isButton ? "B1" : "S1"}]`
      );

      const input = document.getElementsByName(name);
      if (input) {
        input[0].focus();
      }
    }, 0);
  };

  const manageAccordion = (remove: string, add: string) => {
    document.querySelector(remove)?.classList.remove("collapsed");
    document.querySelector(add)?.classList.add("show");
  };

  return (
    <div className="app-container container-xxl pt-3 pt-lg-0">
      <div className="d-flex justify-content-between">
        <FixedHeader>
          <Title
            titleName={`${
              params.cardId
                ? !isCopyMode? `${cardInfo?.cardData?.cardName}` :"Copy New Card"
                : "Create New Card"
            }`}
            breadcrumbClass="d-none"
          >
            {width < 991 && (
              <div>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => setIsOpen(true)}
                >{`Preview`}</button>
              </div>
            )}
          </Title>
        </FixedHeader>
      </div>

      <Formik
        enableReinitialize
        initialValues={
          params.cardId
            ? cardInfo?.cardData && {
                ...cardInfo?.cardData,
                ratio: null,
                theme: `${cardInfo?.cardData?.theme}`,
                socialMediaLinks: cardInfo?.cardData?.socialMediaLinks?.map(
                  (mediaLink: any) => {
                    return {
                      ...mediaLink,
                      placeholder: getPlaceholder(mediaLink.type),
                    };
                  }
                ),
                isBusinessCard:
                  cardInfo?.cardData?.isBusinessCard == true ? "1" : "0",
              }
            : initialValues
        }
        validationSchema={cardValidationSchema}
        validateOnBlur={false}
        validateOnChange={submitCount > 0 ? true : false}
        onSubmit={async (values, actions) => {
          var newValues = {
            ...values,
            logoImage: null,
            website:
              values.website &&
              (["http://", "https://"].some((i: string) =>
                values.website?.includes(i)
              )
                ? values.website
                : `http://${values.website}`),

            socialMediaLinks: JSON.stringify(values.socialMediaLinks),
            htmlContent: getHtmlString(values),
            isBusinessCard: values.isBusinessCard == "1",
          };

          if(params?.cardId && isCopyMode){
            newValues={
              ...values,
              parentCardId :values.parentCardId,
              id:0,
              logoImage: null,
              website:
                values.website &&
                (["http://", "https://"].some((i: string) =>
                  values.website?.includes(i)
                )
                  ? values.website
                  : `http://${values.website}`),
  
              socialMediaLinks: JSON.stringify(values.socialMediaLinks.map(({ type, link, placeholder }: any) => ({
                type,
                link,
                placeholder
              }))),
              htmlContent: getHtmlString(values),
              isBusinessCard: values.isBusinessCard == "1",
  
              customButtons:values.customButtons ? values.customButtons.map((btn : any) => ({
               ...btn,
                id:0
              })) : new Array(),
  
              customSection:values.customSection ? values.customSection.map((section : any) => ({
                ...section,
                 id:0
               })) : new Array()
            };
          }

          Object.keys(newValues).map((x: string) =>
            newValues[x] == null ? (newValues[x] = "") : newValues[x]
          );

          trimObjectStrings(newValues);

          if (params?.cardId && !isCopyMode) {
            await updateCardData(
              newValues,
              params?.cardId,
              () => {
                if (isAdmin) {
                  navigate(adminRelativePath("manage/card"));
                } else {
                  navigate(cardRelativePath(CARD_LISTING));
                }
              },
              (err: any) => {
                Object.keys(err.response.data?.errors || {}).forEach((field) => {
                  err.response.data?.errors[field].forEach((Message: string) => {
                    toast.error(`${Message}`);
                  });
                });
                if (err.response.status === 422) {
                  actions.setErrors(err.response.data.data);
                }
              }
            );
          } else {
            await addCardDataDispatch(
              newValues,
              () => {
                navigate(cardRelativePath(CARD_LISTING));
              },
              // if error is about app credit limit then show pop up modal
              (err: any) => {
                if (err.response.data.error.errorCode == 402) setIsLimit(true);
                if (err.response.status === 422) {
                  actions.setErrors(err.response.data.data);
                }
              }
            );
          }
        }}
      >
        {({
          isSubmitting,
          values,
          setFieldValue,
          errors,
          handleSubmit,
          setTouched,
          touched,
        }) => {
          return (
            <div className={`d-flex gap-5 create-card-wrapper`}>
              <Form>
                <fieldset disabled={isSubmitting}>
                  <CardHeader />

                  <DragDropContext
                    onDragEnd={(result: DropResult) =>
                      onDragEnd(result, setFieldValue, values)
                    }
                  >
                    <Droppable droppableId="droppable">
                      {(provided, snapshot) => (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className="mb-5"
                        >
                          <div className="accordion" id="kt_accordion_1">
                            {values?.sequence
                              ?.split(",")
                              .map((x: string, i: number) => {
                                if (!isNaN(Number(x))) {
                                  return (
                                    <Draggable
                                      key={x}
                                      draggableId={x}
                                      index={i}
                                    >
                                      {(provided, snapshot) => (
                                        <div
                                          ref={provided.innerRef}
                                          {...provided.draggableProps}
                                        >
                                          <div
                                            className={`accordion-item mb-5`}
                                            key={i}
                                          >
                                            <h2
                                              className="accordion-header position-relative"
                                              id={`kt_accordion_1_header_${
                                                i + 1
                                              }`}
                                            >
                                              <button
                                                className={`accordion-button fs-4 fw-bold ${
                                                  x == "1" || x == "3"
                                                    ? ""
                                                    : "collapsed"
                                                }`}
                                                type="button"
                                                data-acc-btn-id={x}
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#kt_accordion_1_body_${
                                                  i + 1
                                                }`}
                                                aria-expanded={`${
                                                  i == 0 ? true : false
                                                }`}
                                                aria-controls={`kt_accordion_1_body_${
                                                  i + 1
                                                }`}
                                              >
                                                {getCardComponent(x)?.name}
                                              </button>
                                              <div
                                                className="d-flex position-absolute justify-content-between align-items-center gap-4"
                                                style={{
                                                  right: "40px",
                                                  zIndex: "1000",
                                                  bottom: "20px",
                                                }}
                                              >
                                                {(x == "1" || x == "3") && (
                                                  <div className="form-check form-check-solid form-switch form-switch-sm form-check-custom fv-row">
                                                    <Field
                                                      className="form-check-input"
                                                      type="checkbox"
                                                      name={`${
                                                        x == "1"
                                                          ? "showPersonalInfo"
                                                          : "showBusinessInfo"
                                                      }`}
                                                      id={`${
                                                        x == "1"
                                                          ? "showPersonalInfo"
                                                          : "showBusinessInfo"
                                                      }`}
                                                    />
                                                    <label className="form-check-label"></label>
                                                  </div>
                                                )}
                                                <i
                                                  className="fa-solid fa-grip-vertical me-4 mt-1"
                                                  {...provided.dragHandleProps}
                                                />
                                              </div>
                                            </h2>
                                            <div
                                              id={`kt_accordion_1_body_${
                                                i + 1
                                              }`}
                                              data-acc-id={x}
                                              className={`accordion-collapse collapse ${
                                                x == "1" || x == "3"
                                                  ? "show"
                                                  : ""
                                              }`}
                                              aria-labelledby={`kt_accordion_1_header_${
                                                i + 1
                                              }`}
                                            >
                                              <div className="accordion-body">
                                                {getCardComponent(x)?.component}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                    </Draggable>
                                  );
                                } else if (x === "CB" || x === "CS") {
                                  return (
                                    <div className="p-5 bg-white border mb-5 rounded d-flex justify-content-between align-items-center">
                                      <span className="fs-4 fw-bold">
                                        {x == "CB"
                                          ? "Custom Button"
                                          : "Custom Section"}
                                      </span>
                                      <button
                                        className="btn btn-color-gray-400 btn-active-icon-info justify-content-end p-0"
                                        onClick={() =>
                                          addFirstButton(
                                            x,
                                            values,
                                            setFieldValue
                                          )
                                        }
                                      >
                                        <KTSVG
                                          path={`/media/icons/duotune/general/gen041.svg`}
                                          className="svg-icon-muted svg-icon-1 me-0"
                                        />
                                      </button>
                                    </div>
                                  );
                                } else {
                                  const seqArr = values.sequence.split(",");
                                  const isCustomButton = x[0] == "B";
                                  const itemIndex: number = isCustomButton
                                    ? values?.customButtons?.findIndex(
                                        (btn: any) => btn.ref == x
                                      )
                                    : values?.customSection?.findIndex(
                                        (sec: any) => sec.ref == x
                                      );

                                  const item = isCustomButton
                                    ? values?.customButtons?.find(
                                        (btn: any) => btn.ref == x
                                      )
                                    : values?.customSection?.find(
                                        (sec: any) => sec.ref == x
                                      );

                                  const sections = seqArr.reduce(
                                    (acc: any, curr: any) => {
                                      if (curr.startsWith("S")) {
                                        const num = parseInt(curr.slice(1));
                                        if (!isNaN(num)) {
                                          acc.push(num);
                                        }
                                      }
                                      return acc;
                                    },
                                    []
                                  );

                                  const buttons = seqArr.reduce(
                                    (acc: any, curr: any) => {
                                      if (curr.startsWith("B")) {
                                        const num = parseInt(curr.slice(1));
                                        if (!isNaN(num)) {
                                          acc.push(num);
                                        }
                                      }
                                      return acc;
                                    },
                                    []
                                  );

                                  return (
                                    <Draggable
                                      key={x}
                                      draggableId={x}
                                      index={i}
                                    >
                                      {(provided, snapshot) => (
                                        <div
                                          ref={provided.innerRef}
                                          {...provided.draggableProps}
                                        >
                                          <div
                                            className={`accordion-item mb-5 `}
                                            key={i}
                                          >
                                            <h2
                                              className="accordion-header position-relative"
                                              id={`kt_accordion_1_header_${
                                                i + 1
                                              }`}
                                            >
                                              <button
                                                className={`accordion-button fs-4 fw-bold collapsed`}
                                                data-acc-btn-id={x}
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#kt_accordion_1_body_${
                                                  i + 1
                                                }`}
                                                aria-expanded={`${
                                                  i == 0 ? true : false
                                                }`}
                                                aria-controls={`kt_accordion_1_body_${
                                                  i + 1
                                                }`}
                                              >
                                                {isCustomButton
                                                  ? `Custom Button ${
                                                      item && item.name
                                                        ? `- ${item.name}`
                                                        : ""
                                                    }`
                                                  : `Custom Section ${
                                                      item && item.title
                                                        ? `- ${item.title}`
                                                        : ""
                                                    }`}
                                              </button>
                                              <div
                                                className="d-flex position-absolute justify-content-between align-items-center gap-4"
                                                style={{
                                                  right: "40px",
                                                  zIndex: "1000",
                                                  bottom: "12px",
                                                }}
                                              >
                                                {isCustomButton
                                                  ? buttons.length == 1 && (
                                                      <button
                                                        type="button"
                                                        className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger d-block`}
                                                        onClick={() =>
                                                          removeCustomButton(
                                                            values,
                                                            setFieldValue,
                                                            item,
                                                            setTouched,
                                                            touched
                                                          )
                                                        }
                                                      >
                                                        <KTSVG
                                                          path={`/media/icons/duotune/general/gen040.svg`}
                                                          className="svg-icon-muted svg-icon-1"
                                                        />
                                                      </button>
                                                    )
                                                  : sections.length == 1 && (
                                                      <button
                                                        type="button"
                                                        className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger d-block`}
                                                        onClick={() =>
                                                          removeCustomSection(
                                                            values,
                                                            setFieldValue,
                                                            item,
                                                            setTouched,
                                                            touched
                                                          )
                                                        }
                                                      >
                                                        <KTSVG
                                                          path={`/media/icons/duotune/general/gen040.svg`}
                                                          className="svg-icon-muted svg-icon-1"
                                                        />
                                                      </button>
                                                    )}

                                                <button
                                                  type="button"
                                                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-${
                                                    isCustomButton
                                                      ? `S${buttons[0]}` == x
                                                        ? "info"
                                                        : "danger"
                                                      : `S${sections[0]}` == x
                                                      ? "info"
                                                      : "danger"
                                                  } d-block`}
                                                  onClick={() => {
                                                    if (isCustomButton) {
                                                      if (
                                                        `B${buttons[0]}` == x
                                                      ) {
                                                        // Add Button on first custom button
                                                        addCustomButton(
                                                          values,
                                                          setFieldValue
                                                        );
                                                      } else {
                                                        // Remove that particular button
                                                        removeCustomButton(
                                                          values,
                                                          setFieldValue,
                                                          item,
                                                          setTouched,
                                                          touched
                                                        );
                                                      }
                                                    } else {
                                                      if (
                                                        `S${sections[0]}` == x
                                                      ) {
                                                        // Add Button on first custom section
                                                        addCustomSection(
                                                          values,
                                                          setFieldValue
                                                        );
                                                      } else {
                                                        // Remove that particular section
                                                        removeCustomSection(
                                                          values,
                                                          setFieldValue,
                                                          item,
                                                          setTouched,
                                                          touched
                                                        );
                                                      }
                                                    }
                                                  }}
                                                >
                                                  {isCustomButton ? (
                                                    <>
                                                      <KTSVG
                                                        path={`/media/icons/duotune/general/gen04${
                                                          `B${buttons[0]}` == x
                                                            ? "1"
                                                            : "0"
                                                        }.svg`}
                                                        className="svg-icon-muted svg-icon-1"
                                                      />
                                                    </>
                                                  ) : (
                                                    <KTSVG
                                                      path={`/media/icons/duotune/general/gen04${
                                                        `S${sections[0]}` == x
                                                          ? "1"
                                                          : "0"
                                                      }.svg`}
                                                      className="svg-icon-muted svg-icon-1"
                                                    />
                                                  )}
                                                </button>

                                                <i
                                                  className="fa-solid fa-grip-vertical me-4 mt-1"
                                                  {...provided.dragHandleProps}
                                                />
                                              </div>
                                            </h2>
                                            <div
                                              id={`kt_accordion_1_body_${
                                                i + 1
                                              }`}
                                              data-acc-id={x}
                                              className={`accordion-collapse collapse`}
                                              aria-labelledby={`kt_accordion_1_header_${
                                                i + 1
                                              }`}
                                            >
                                              <div className="accordion-body p-0">
                                                {isCustomButton
                                                  ? item && (
                                                      <CustomLinks
                                                        customButton={item}
                                                        i={itemIndex}
                                                      />
                                                    )
                                                  : item && (
                                                      <CustomSection
                                                        customSection={item}
                                                        i={itemIndex}
                                                      />
                                                    )}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                    </Draggable>
                                  );
                                }
                              })}
                          </div>
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </DragDropContext>

                  <div className="card p-md-6 p-3">
                    <Customize fontListData={fontListData} />
                    <div className="separator separator-dashed border-secondary my-5" />
                    <CardName />
                  </div>
                </fieldset>
                <div className="d-flex justify-content-end bg-white px-md-6 px-3 pb-3 pb-md-6 rounded">
                  <button
                    type="reset"
                    className="btn btn-light btn-active-light-primary me-4"
                    onClick={() => 
                      isAdmin
                      ? navigate(adminRelativePath(`manage/card`))
                      : navigate(`${cardRelativePath(CARD_LISTING)}`)
                  
                    }
                  >
                    {CANCEL}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onMouseDown={() => handleSubmit()}
                    onClick={() => {
                      setSubmitCount(submitCount + 1);
                      if (Object.entries(errors).length) {
                        handleErrors(errors, values);
                      }
                    }}
                  >
                    {isSubmitting ? PLEASE_WAIT : SUBMIT}
                  </button>
                </div>
              </Form>

              {/* Preview Component for web START */}
              <div className="position-fixed card-preview-wrapper">
                {width > 992 && <Preview />}
              </div>
              {/* Preview Component for web END */}

              {/* Preview Modal for mobile START */}
              {width < 992 && (
                <>
                  <CanvasModal
                    show={isOpen}
                    onHide={closeModal}
                    confirmBtn="Close"
                    confirmFun={closeModal}
                    contentClassName="bg-transparent"
                    footerAlign="center"
                    isFooterBorder={false}
                  >
                    <Preview />
                  </CanvasModal>
                </>
              )}
              {/* Preview Modal for mobile END */}
            </div>
          );
        }}
      </Formik>

      <AlertModal
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start"
        alertType=""
        alertTitle="Limit exceeded"
        alertBody="Kindly contact administrator."
        confirmBtn="Ok"
        confirmFun={() => setIsLimit(false)}
        show={isLimit}
        onHide={() => setIsLimit(false)}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    cardInfo: state.getCardDataReducer,
    fontListData: state.fontFamilyReducer,

    brandInfo: state.addBrandInfoReducer?.res?.data,
    loading: state.addBrandInfoReducer?.loading,

    createError: state.addCardDataReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addCardDataDispatch: (
      data: object,
      callback?: Function,
      errCallBack?: Function
    ) => dispatch(addCardData(data, callback, errCallBack)),
    getCardData: (id: number) => dispatch(getCardData(id)),
    getCopyCardData: (id: number) => dispatch(getCopyCardData(id)),
    updateCardData: (
      formData: object,
      id: any,
      callback?: Function,
      errCallBack?: Function
    ) => dispatch(updateCardData(formData, id, callback, errCallBack)),
    getFontDispatch: () => dispatch(getFont()),
    getBrandInformationDispatch: (id?: string) =>
      dispatch(getBrandInfoAction(id && id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateCard);
