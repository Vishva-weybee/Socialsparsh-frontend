import { Sortable } from "@shopify/draggable";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { ErrorMessage, Field, Formik } from "formik";
import { useEffect, useMemo, useRef, useState } from "react";
import { Modal } from "react-bootstrap";
import { connect } from "react-redux";
import * as Yup from "yup";
import { KTSVG } from "../../../../../../_metronic/helpers";
import { SAVING } from "../../../../../helpers/GlobalConstants";
import {
  getCachedImage,
  replaceImage,
  scrollToTarget,
} from "../../../../../helpers/helperFunction";
import {
  addTestimonialAction,
  deleteTestimonialAction,
  getTestimonialByIdAction,
  getTestimonialsAction,
  testimonialSequenceAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { InputImage } from "../../../common/InputImage/InputImage";
import Loader from "../../../common/Loader";

export interface props {
  getTestimonials: Function;
  loadingTestimonials: boolean;
  testimonials: any;
  errTestimonials: any;
  addTestiomonials: Function;
  deleteTestimonial: Function;
  getTestimonialById: Function;
  testimonialById: any;
  setTestimonialSequence: Function;
  errors: any;
  touched: any;
  adding: boolean;
  deleting: boolean;
  loading: boolean;
}

const Testimonial: React.FC<props> = ({
  getTestimonials,
  testimonials,
  addTestiomonials,
  deleteTestimonial,
  getTestimonialById,
  testimonialById,
  setTestimonialSequence,
  adding,
  deleting,
  loading,
}) => {
  const containerRef = useRef(null);
  const [showTestimonialForm, setTestimonialForm] = useState(false);
  const [editTestimonial, setEditTestimonial] = useState(false);
  const [newSequence, setNewSequence] = useState<any>([]);
  const testimonialFormRef = useRef<any>(null);
  const [submitCount, setSubmitCount] = useState(0);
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

      setTestimonialSequence(updatedSequence);
    });

    return () => {
      sortable.destroy();
    };
  }, [containerRef]);

  useEffect(() => {
    getTestimonials();
  }, []);

  const validationSchema = Yup.object().shape({
    // image: Yup
    //   .mixed()
    //   // .nullable(),
    //   // .test("required", "Image is required", (value: any) => {
    //   //   let req: any;
    //   //   if (editTestimonial) req = true
    //   //   if (value) req = true
    //   //   return req;
    //   // })
    //   .test("is-valid-type", "Invalid image format",
    //     (value: any) => {
    //       if (!editTestimonial) {
    //         const supportedFormats: any = { image: ['jpg', 'gif', 'png', 'jpeg', 'svg', 'webp'] };
    //         return value && value.name.toLowerCase() &&
    //           supportedFormats['image'].indexOf(value && value.name.toLowerCase().split('.').pop()) > -1;
    //       }
    //       return true;
    //     }
    //   ),
    reviewText: Yup.string().trim().required("Review Text is required"),
    name: Yup.string().trim().required("Name is required"),
  });

  const handleSubmit = (values: any, resetForm: any) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]: any) => {
      if (value == null) {
        return;
      } else if (typeof value == "string") {
        formData.append(key, value.trim());
      } else {
        formData.append(key, value);
      }
    });
    addTestiomonials(formData, () => {
      getTestimonials();
      setTestimonialForm(false);
      setEditTestimonial(false);
      resetForm();
    });
  };

  const onAdd = () => {
    setTestimonialForm(true);
    setEditTestimonial(false);
  };

  const onClose = () => {
    setTestimonialForm(false);
  };

  const onEdit = async (id: any) => {
    setTestimonialForm(true);
    setEditTestimonial(true);
    await getTestimonialById(id);
    await scrollToTarget(testimonialFormRef);
  };

  const onDelete = (id: any) => {
    deleteTestimonial(id, () => {
      getTestimonials();
    });
  };

  const initialValues = {
    reviewText: "",
    image: "",
    name: "",
    imagePath: "",
    id: 0,
    title: "",
  };

  return (
    <>
      <div className={` mb-5 mb-xl-8 `}>
        <div className="border-top pt-5 d-flex justify-content-between mb-6 align-items-center">
          <h3 className="card-title align-items-start flex-column m-0">
            <span className="card-label fw-bold fs-3">Testimonials</span>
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
              Add Testimonial
            </button>
          </div>
        </div>
        {/* Testimonial Title */}
        <div className="row mb-6">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Testimonial Section Title
          </label>
          <div className="col-lg-8 fv-row">
            <Field
              type="text"
              name={`testimonialTitle`}
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder={`Testimonial Section Title`}
            />
          </div>
        </div>

        <div className="">
          <CanvasModal
            cancelFun={onClose}
            cancelBtn="Close"
            show={showTestimonialForm}
            onHide={onClose}
            isButtons={false}
            scrollable={true}
            dialogClassName="modal-lg"
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="modal-title h4">
                  {`${editTestimonial ? "Edit" : "Add"}`} Testimonial
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {loading ? (
                <Loader />
              ) : (
                <Formik
                  initialValues={
                    editTestimonial
                      ? testimonialById && testimonialById
                      : initialValues
                  }
                  onSubmit={(values, { resetForm }) => {
                    handleSubmit(values, resetForm);
                  }}
                  enableReinitialize
                  validationSchema={validationSchema}
                  validateOnBlur={submitCount > 0 ? true : false}
                  validateOnChange={submitCount > 0 ? true : false}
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
                        ref={testimonialFormRef}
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
                              htmlFor={`name`}
                            >
                              Name
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                autoFocus
                                type="text"
                                name={`name`}
                                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                  touched["name"] &&
                                  errors["name"] &&
                                  "is-invalid inValidBorder"
                                }`}
                                placeholder={`Name`}
                              />
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`name`}
                                  component="div"
                                  className="fv-help-block"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="row mb-6">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6"
                              htmlFor={`title`}
                            >
                              Sub Title
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                type="text"
                                name={`title`}
                                className="form-control form-control-lg form-control-solid input-focus-border-line"
                                placeholder={`Sub Title`}
                              />
                            </div>
                          </div>
                          <div className="row mb-6">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6"
                              htmlFor={`image`}
                            >
                              Image
                            </label>
                            <div className="col-lg-8 fv-row">
                              <InputImage
                                name={`image`}
                                disabled={false}
                                setFieldValue={setFieldValue}
                                defaultValue={useMemo(() => {
                                  return values.image
                                    ? values.image
                                    : getCachedImage(values.imagePath);
                                }, [values.imagePath, values.image])}
                                // defaultValue={
                                //   values.image
                                //     ? values.image
                                //     : `${values.imagePath}?v=${Math.random()}`
                                // }
                                acceptableFileType={".jpg, .jpeg"}
                              />
                            </div>
                          </div>

                          <div className="row ">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6 required"
                              htmlFor={`reviewText`}
                            >
                              Review Text
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                as="textarea"
                                type="text"
                                name={`reviewText`}
                                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                  touched["reviewText"] &&
                                  errors["reviewText"] &&
                                  "is-invalid inValidBorder"
                                }`}
                                placeholder={`Review Text`}
                              />
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`reviewText`}
                                  component="div"
                                  className="fv-help-block"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="d-flex align-items-center justify-content-end mt-7">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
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

          {deleting ? (
            <Loader />
          ) : (
            <div className="draggable-zone" ref={containerRef}>
              {testimonials &&
                testimonials?.map((data: any, i: any) => {
                  return (
                    <div className=" draggable" data-id={data.id} key={i}>
                      <div className="p-4 border mb-6 draggable-handle">
                        <div className="d-flex align-items-center mb-5 ">
                          <div className="d-flex align-items-center flex-grow-1">
                            <div className="symbol symbol-45px me-5">
                              <img
                                src={`${data.imagePath}?v=${Math.random()}`}
                                alt=""
                                onError={replaceImage}
                              />
                            </div>

                            <div className="d-flex flex-column">
                              <a
                                href="#"
                                className="text-gray-800 text-hover-primary fs-6 fw-bold"
                              >
                                {data.name}
                              </a>

                              <span className="text-gray-400 fw-semibold">
                                {data.title}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mb-5">
                          <p className="text-gray-800 fw-normal mb-5">
                            {data.reviewText}
                          </p>

                          <div className="d-flex align-items-center mb-5">
                            <button
                              type="button"
                              className="btn btn-sm btn-light btn-color-muted btn-active-light-warning px-4 py-2 me-4 no-drag"
                              onClick={() => {
                                onEdit(data.id);
                              }}
                              title="Edit"
                            >
                              <KTSVG
                                path="/media/icons/duotune/art/art005.svg"
                                className="svg-icon-2 m-0"
                              />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-light btn-color-muted btn-active-light-danger px-4 py-2 no-drag"
                              onClick={() => {
                                onDelete(data.id);
                              }}
                              title="Delete"
                            >
                              <KTSVG
                                path="/media/icons/duotune/general/gen027.svg"
                                className="svg-icon-2 m-0"
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingTestimonials: state.getTestimonialsReducer.loading,
    testimonials: state.getTestimonialsReducer.testimonials,
    errTestimonials: state.getTestimonialsReducer,

    loading: state.getTestimonialByIdReducer.loading,

    testimonialById: state.getTestimonialByIdReducer.testimonialById,
    adding: state.testimonialReducer.addTestimonialLoading,
    deleting: state.testimonialReducer.deleteTestimonialLoading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getTestimonials: () => dispatch(getTestimonialsAction()),
    getTestimonialById: (id: any) => dispatch(getTestimonialByIdAction(id)),
    addTestiomonials: (data: any, callback: Function) =>
      dispatch(addTestimonialAction(data, callback)),
    deleteTestimonial: (id: any, callback: Function) =>
      dispatch(deleteTestimonialAction(id, callback)),
    setTestimonialSequence: (data: any) =>
      dispatch(testimonialSequenceAction(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Testimonial);
