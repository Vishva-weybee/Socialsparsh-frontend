import { ErrorMessage, Field, Formik } from "formik";
import { useEffect, useMemo, useRef, useState } from "react";
import { KTSVG } from "../../../../../../_metronic/helpers";
import { connect } from "react-redux";
import {
  addImageSliderAction,
  deleteImageSliderAction,
  getDetailsAction,
  getImageSliderAction,
  getImageSliderByIdAction,
  imageSliderSequenceAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import Loader from "../../../common/Loader";
import { InputImage } from "../../../common/InputImage/InputImage";
import { Sortable } from "@shopify/draggable";
import * as Yup from "yup";
import { SAVING } from "../../../../../helpers/GlobalConstants";
import {
  getCachedImage,
  scrollToTarget,
} from "@src/app/helpers/helperFunction";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";

export interface props {
  deleteImageSlider: Function;
  addImageSlider: Function;
  getImageSliderById: Function;
  getImageSlider: Function;
  loadingImageSlider: boolean;
  errImageSlider: any;
  imageSliderById: any;
  imageSlider: any;
  setImageSliderSequence: Function;
  getDetails: Function;
  deleting: boolean;
  adding: boolean;
  loading: boolean;
}

const LogoSlider: React.FC<props> = ({
  addImageSlider,
  deleteImageSlider,
  getImageSlider,
  getImageSliderById,
  loadingImageSlider,
  errImageSlider,
  imageSlider,
  imageSliderById,
  setImageSliderSequence,
  getDetails,
  deleting,
  adding,
  loading,
}) => {
  const containerRef = useRef(null);
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState(false);
  const [newSequence, setNewSequence] = useState<any>([]);
  const imageSliderFormRef = useRef<any>(null);
  const [count, setSubmitCount] = useState(0);

  useEffect(() => {
    getImageSlider();
  }, []);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;
    const isPrevented = (element: any, classesToPrevent: any) => {
      let currentElem = element;
      let isParent = false;

      while (currentElem) {
        const hasClass = Array.from(currentElem.classList).some((cls) =>
          classesToPrevent.includes(cls)
        );
        if (hasClass) {
          isParent = true;
          currentElem = undefined;
        } else {
          currentElem = currentElem.parentElement;
        }
      }

      return isParent;
    };

    const sortable = new Sortable(container, {
      draggable: ".draggable",
      handle: ".draggable-handle",
      mirror: {
        appendTo: "body",
        constrainDimensions: true,
      },
    });

    sortable.on("drag:start", (event) => {
      const currentTarget = event.originalEvent.target;

      if (isPrevented(currentTarget, ["no-drag"])) {
        event.cancel();
      }
      const items = Array.from(document.querySelectorAll(".draggable"));
      const sequence = items.map((item) => item.getAttribute("data-id"));

      setNewSequence(sequence);
    });

    sortable.on("drag:stop", (event) => {
      const items = Array.from(
        event.sourceContainer.querySelectorAll(".draggable")
      );

      let countSequence = 0;
      const updatedSequence = items.reduce((acc: any, item: any) => {
        if (!item.classList.contains("draggable--original")) {
          countSequence++;
          return [
            ...acc,
            { id: item.getAttribute("data-id"), sequence: countSequence },
          ];
        }
        return acc;
      }, []);

      setImageSliderSequence(updatedSequence);
    });

    return () => {
      sortable.destroy();
    };
  }, [containerRef]);

  const validationSchema = Yup.object().shape({
    text: Yup.string().trim().required("Text is required"),
    image: Yup.mixed()
      .nullable()
      .test("required", "Image is required", (value: any) => {
        let req: any;
        if (edit) req = true;
        if (value) req = true;
        return req;
      })
      .test("is-valid-type", "Invalid image format", (value: any) => {
        if (!edit) {
          const supportedFormats: any = {
            image: ["jpg", "gif", "png", "jpeg", "svg", "webp"],
          };
          return (
            value &&
            value.name.toLowerCase() &&
            supportedFormats["image"].indexOf(
              value && value.name.toLowerCase().split(".").pop()
            ) > -1
          );
        }
        return true;
      }),
  });

  const handleSubmit = (values: any, resetForm: any) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]: any) => {
      formData.append(key, value);
    });

    addImageSlider(formData, () => {
      getImageSlider();
      setShowForm(false);
      resetForm();
      setEdit(false);
    });
  };

  const onAdd = () => {
    setShowForm(true);
    setEdit(false);
  };

  const onClose = () => {
    setShowForm(false);
    setEdit(false);
  };

  const onEdit = async (id: any) => {
    setShowForm(true);
    setEdit(true);
    await getImageSliderById(id);
    await scrollToTarget(imageSliderFormRef);
  };

  const onDelete = (id: any) => {
    deleteImageSlider(id, () => {
      getImageSlider();
    });
  };

  const initialValues = { text: "", image: "", imagePath: "" };

  return (
    <>
      <div className={` mb-5 mb-xl-8`}>
        <div className="border-top pt-5 d-flex justify-content-between mb-6 align-items-center">
          <h3 className="card-title align-items-start flex-column m-0">
            <span className="card-label fw-bold fs-3 mb-1">Logo Slider</span>
          </h3>
          <div
            className="card-toolbar"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-trigger="hover"
            title="Click to add a user"
          >
            <button
              type="button"
              className="btn btn-sm btn-light-primary"
              onClick={onAdd}
            >
              <KTSVG
                path="/media/icons/duotune/arrows/arr075.svg"
                className="svg-icon-3"
              />
              Add Logo
            </button>
          </div>
        </div>
        <div>
          <div className="row mb-6">
            <label className="col-lg-4 col-form-label fw-bold fs-6">
              Slider Section Title
            </label>
            <div className="col-lg-8 fv-row">
              <Field
                type="text"
                name={`imageSliderTitle`}
                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                placeholder={`Slider Title Ex. Our Clients / Our Certificates`}
              />
            </div>
          </div>

          <CanvasModal
            cancelFun={onClose}
            cancelBtn="Close"
            show={showForm}
            onHide={onClose}
            isButtons={false}
            scrollable={true}
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="modal-title h4">
                  {`${edit ? "Edit" : "Add"}`} Logo
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {loading ? (
                <Loader />
              ) : (
                <Formik
                  initialValues={
                    edit ? imageSliderById && imageSliderById : initialValues
                  }
                  onSubmit={(values, { resetForm }) => {
                    handleSubmit(values, resetForm);
                  }}
                  enableReinitialize
                  validationSchema={validationSchema}
                  validateOnBlur={count > 0 ? true : false}
                  validateOnChange={count > 0 ? true : false}
                >
                  {({
                    values,
                    setFieldValue,
                    touched,
                    errors,
                    submitForm,
                    submitCount,
                  }) => (
                    setSubmitCount(submitCount),
                    (
                      <div
                        className=""
                        ref={imageSliderFormRef}
                        onKeyDown={(
                          e: React.KeyboardEvent<HTMLInputElement>
                        ) => {
                          if (e.key === "Enter" || e.keyCode === 13) {
                            submitForm();
                          }
                        }}
                      >
                        <fieldset disabled={adding}>
                          <div className="row mb-6">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6 required"
                              htmlFor={`text`}
                            >
                              Text
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                autoFocus
                                type="text"
                                name={`text`}
                                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                  touched["text"] &&
                                  errors["text"] &&
                                  "is-invalid inValidBorder"
                                }`}
                                placeholder={`Text`}
                              />
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`text`}
                                  component="div"
                                  className="fv-help-block"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="row">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6 required"
                              htmlFor={`image`}
                            >
                              Image
                            </label>
                            <div className="col-lg-8 fv-row">
                              <InputImage
                                name={`image`}
                                disabled={false}
                                setFieldValue={setFieldValue}
                                // defaultValue={
                                //   values.image
                                //     ? values.image
                                //     : `${values.imagePath}?v=${Math.random()}`
                                // }
                                defaultValue={useMemo(() => {
                                  return values.image
                                    ? values.image
                                    : getCachedImage(values.imagePath);
                                }, [values.imagePath, values.image])}
                                acceptableFileType={".jpg, .jpeg"}
                              />
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`image`}
                                  component="div"
                                  className="fv-help-block"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="d-flex align-items-center justify-content-end mt-7">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm "
                              disabled={adding}
                              onClick={submitForm}
                            >
                              {adding ? SAVING : "Save"}
                            </button>
                          </div>
                        </fieldset>
                      </div>
                    )
                  )}
                </Formik>
              )}
            </Modal.Body>
          </CanvasModal>
          <div className="row draggable-zone" ref={containerRef}>
            {loadingImageSlider || deleting ? (
              <Loader />
            ) : (
              <>
                {imageSlider &&
                  imageSlider?.map((data: any, i: any) => {
                    return (
                      <div
                        className="col-6 col-md-3 col-xxl-3 draggable mb-6"
                        data-id={data.id}
                        key={i}
                      >
                        <div className="card-body border d-flex flex-center flex-column p-9  draggable-handle">
                          <div className="mb-5">
                            <div className="symbol symbol-100px symbol-circle">
                              <img
                                alt="Pic"
                                src={`${data.imagePath}?v=${Math.random()}`}
                              />
                            </div>
                          </div>
                          <div className="fs-4 text-gray-600 text-hover-primary fw-bold mb-0 text-center text-truncate w-100">
                            {data.text}
                          </div>
                          <div className="mt-5">
                            <span
                              className="cursor-pointer btn btn-sm btn-light btn-color-muted btn-active-light-warning px-4 py-2 no-drag me-2"
                              onClick={() => onEdit(data.id)}
                              title="Edit"
                            >
                              <KTSVG
                                path="/media/icons/duotune/art/art005.svg"
                                className="svg-icon-2 me-0"
                              />
                            </span>
                            <span
                              className="cursor-pointer btn btn-sm btn-light btn-color-muted btn-active-light-danger px-4 py-2 no-drag"
                              onClick={() => onDelete(data.id)}
                              title="Delete"
                            >
                              <KTSVG
                                path="/media/icons/duotune/general/gen027.svg"
                                className="svg-icon-2 m-0"
                              />
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    imageSliderById: state.getImageSliderByIdReducer.imageSliderById,
    loading: state.getImageSliderByIdReducer.loading,

    imageSlider: state.getImageSliderReducer.imageSlider,
    errImageSlider: state.getImageSliderReducer.error,
    loadingImageSlider: state.getImageSliderReducer.loading,

    adding: state.imageSliderReducer.addImageSliderLoading,
    deleting: state.imageSliderReducer.deleteImageSliderLoading,

    details: state.loginDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getImageSlider: () => dispatch(getImageSliderAction()),
    getImageSliderById: (id: any) => dispatch(getImageSliderByIdAction(id)),
    addImageSlider: (data: any, callback: Function) =>
      dispatch(addImageSliderAction(data, callback)),
    deleteImageSlider: (id: any, callback: Function) =>
      dispatch(deleteImageSliderAction(id, callback)),
    setImageSliderSequence: (data: any) =>
      dispatch(imageSliderSequenceAction(data)),

    getDetails: () => dispatch(getDetailsAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LogoSlider);
