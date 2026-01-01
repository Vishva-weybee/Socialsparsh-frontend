import { connect } from "react-redux";
import { ErrorMessage, Field, Formik } from "formik";
import { KTSVG } from "../../../../../../_metronic/helpers";
import { useEffect, useMemo, useRef, useState } from "react";
import { Sortable } from "@shopify/draggable";
import { InputImage } from "../../../common/InputImage/InputImage";
import * as Yup from "yup";
import {
  addSliderAction,
  deleteSliderAction,
  getSliderAction,
  getSliderByIdAction,
  sliderSequenceAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { SAVING } from "../../../../../helpers/GlobalConstants";
import Loader from "../../../common/Loader";
import {
  getCachedImage,
  scrollToTarget,
} from "@src/app/helpers/helperFunction";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";

export interface props {
  deleteSlider: Function;
  addSlider: Function;
  getSlider: Function;
  errSlilder: any;
  slider: any;
  loadingSlider: boolean;
  getSliderById: Function;
  slideById: any;
  setCarouselSequence: Function;
  deleting: boolean;
  adding: boolean;
  loading: boolean;
}

const BannerSlider: React.FC<props> = ({
  slider,
  loadingSlider,
  errSlilder,
  getSlider,
  deleteSlider,
  addSlider,
  getSliderById,
  slideById,
  setCarouselSequence,
  adding,
  deleting,
  loading,
}) => {
  const containerRef = useRef(null);
  const [showSliderForm, setShowSliderForm] = useState(false);
  const [sliderEdit, setSliderEdit] = useState(false);
  const [newSequence, setNewSequence] = useState<any>([]);
  const bannerFormRef = useRef<any>(null);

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

      setCarouselSequence(updatedSequence);
    });

    return () => {
      sortable.destroy();
    };
  }, [containerRef]);

  useEffect(() => {
    getSlider();
  }, []);

  const validationSchema = Yup.object().shape({
    image: Yup.mixed()
      .nullable()
      .test("required", "Image is required", (value: any) => {
        let req: any;
        if (sliderEdit) req = true;
        if (value) req = true;
        return req;
      })
      .test("is-valid-type", "Invalid image format", (value: any) => {
        if (!sliderEdit) {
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
    // image: Yup
    //   .mixed()
    //   .required("Image is required")
    //   .test("is-valid-type", "Invalid image format",
    //     (value: any) => {
    //       const supportedFormats: any = { image: ['jpg', 'gif', 'png', 'jpeg', 'svg', 'webp'] };
    //       return value && value.name.toLowerCase() &&
    //         supportedFormats['image'].indexOf(value && value.name.toLowerCase().split('.').pop()) > -1;
    //     }
    //   )
  });

  const handleSubmit = (values: any, resetForm: any, setTouched: any) => {
    setTouched({ image: true }).then((res: any) => {
      if (JSON.stringify(res) == "{}") {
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

        addSlider(formData, () => {
          getSlider();
          setShowSliderForm(false);
          resetForm();
          setSliderEdit(false);
        });
      }
    });
  };

  const onAdd = () => {
    setShowSliderForm(true);
    setSliderEdit(false);
  };

  const onClose = () => {
    setShowSliderForm(false);
  };

  const onEdit = async (id: any) => {
    setShowSliderForm(true);
    setSliderEdit(true);
    await getSliderById(id);
    await scrollToTarget(bannerFormRef);
  };

  const onDelete = (id: any) => {
    deleteSlider(id, () => {
      getSlider();
    });
  };

  const initialValues = {
    title: "",
    image: null,
    description: "",
    imagePath: "",
  };

  return (
    <>
      <div className={`mb-5 mb-xl-8`}>
        <div className="border-top pt-5 d-flex justify-content-between mb-6 align-items-center">
          <h3 className="card-title align-items-start flex-column">
            <span className="card-label fw-bold fs-3 mb-1">Banner Slider</span>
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
              Add Banner
            </button>
          </div>
        </div>

        <div className="">
          <CanvasModal
            cancelFun={onClose}
            cancelBtn="Close"
            show={showSliderForm}
            onHide={onClose}
            isButtons={false}
            scrollable={true}
            dialogClassName="modal-lg"
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="modal-title h4">
                  {`${sliderEdit ? "Edit" : "Add"}`} Banner
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {loading ? (
                <Loader />
              ) : (
                <Formik
                  initialValues={
                    sliderEdit ? slideById && slideById : initialValues
                  }
                  onSubmit={() => {}}
                  enableReinitialize
                  validationSchema={validationSchema}
                >
                  {({ values, setFieldValue, resetForm, setTouched }: any) => {
                    return (
                      <div
                        className=""
                        ref={bannerFormRef}
                        onKeyDown={(
                          e: React.KeyboardEvent<HTMLInputElement>
                        ) => {
                          if (e.key === "Enter" || e.keyCode === 13) {
                            handleSubmit(values, resetForm, setTouched);
                          }
                        }}
                      >
                        <fieldset disabled={adding}>
                          <div className="row mb-6">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6"
                              htmlFor={`title`}
                            >
                              Title
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                autoFocus
                                type="text"
                                name={`title`}
                                className="form-control form-control-lg form-control-solid input-focus-border-line"
                                placeholder={`Title`}
                              />
                            </div>
                          </div>

                          <div className="row mb-6">
                            <div className="col-lg-4">
                              <label
                                className=" col-form-label fw-bold fs-6 required me-2"
                                htmlFor={`image`}
                              >
                                Image
                              </label>
                              <span
                                data-tooltip={
                                  "Upload image of size 1400px x 600px"
                                }
                              >
                                <i className="fa-solid fa-circle-info" />
                              </span>
                            </div>

                            <div className="col-lg-8 fv-row">
                              <InputImage
                                name={`image`}
                                disabled={false}
                                setFieldValue={setFieldValue}
                                // defaultValue={
                                //   values.image ||
                                //   `${values.imagePath}?v=${Math.random()}`
                                // }
                                defaultValue={useMemo(() => {
                                  return values.image
                                    ? values.image
                                    : getCachedImage(values.imagePath);
                                }, [values.imagePath, values.image])}
                                acceptableFileType={".jpg, .jpeg"}
                                // isPreview={true}
                                isWeb={true}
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

                          <div className="row">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6"
                              htmlFor={`description`}
                            >
                              Description
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                type="text"
                                as="textarea"
                                name={`description`}
                                className={
                                  "form-control form-control-lg form-control-solid input-focus-border-line"
                                }
                                placeholder={`Description`}
                              />
                            </div>
                          </div>
                          <div className="d-flex mt-7 align-items-center justify-content-end">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => {
                                handleSubmit(values, resetForm, setTouched);
                              }}
                              disabled={adding}
                            >
                              {adding ? SAVING : "Save"}
                            </button>
                          </div>
                        </fieldset>
                      </div>
                    );
                  }}
                </Formik>
              )}
            </Modal.Body>
          </CanvasModal>

          {deleting ? (
            <Loader />
          ) : (
            <div className="row draggable-zone" ref={containerRef}>
              {slider &&
                slider.map((data: any, i: any) => {
                  return (
                    <div
                      className="col-lg-6 col-12 draggable mb-6"
                      data-id={data.id}
                      key={i}
                    >
                      <div
                        className={`card border  min-h-250px min-h-sm-300px draggable-handle`}
                      >
                        <div className="card-header border-0 p-5 flex-nowrap">
                          <h3 className="card-title align-items-start flex-column text-truncate card-heading">
                            <span className="card-label text-truncate overflow-hidden w-100 fw-bold fs-4 mb-1">
                              {data.title}
                            </span>
                          </h3>
                          <div className="card-toolbar card-btn flex-nowrap justify-content-end align-items-start">
                            <button
                              type="button"
                              className="btn btn-sm btn-color-muted text-hover-warning p-0 no-drag"
                              onClick={() => onEdit(data.id)}
                              title="Edit"
                            >
                              <KTSVG
                                path="/media/icons/duotune/art/art005.svg"
                                className="w-10px svg-icon-3"
                              />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-color-muted text-hover-danger p-0 no-drag"
                              onClick={() => onDelete(data.id)}
                              title="Delete"
                            >
                              <KTSVG
                                path="/media/icons/duotune/general/gen027.svg"
                                className="svg-icon-3 m-0"
                              />
                            </button>
                          </div>
                        </div>
                        <div className="d-flex flex-column">
                          <div className="d-flex justify-content-center align-items-center">
                            <div className="product-card-img-wrapper">
                              <img
                                alt="banner img"
                                src={`${data.imagePath}?v=${Math.random()}`}
                                className="object-fit-cover product-img rounded"
                              />
                            </div>
                          </div>
                          <div className="pt-5">
                            <p className="px-5 fw-bold text-gray-700 product-card-desc">
                              {data.description}
                            </p>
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
    loadingSlider: state.getSliderReducer.loading,
    slider: state.getSliderReducer.slider,
    errSlilder: state.getSliderReducer.error,

    slideById: state.getSliderByIdReducer.slideById,
    loading: state.getSliderByIdReducer.loading,

    adding: state.sliderReducer.addSliderLoading,
    deleting: state.sliderReducer.deleteSliderLoading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getSlider: () => dispatch(getSliderAction()),
    getSliderById: (id: any) => dispatch(getSliderByIdAction(id)),
    addSlider: (data: any, callback: Function) =>
      dispatch(addSliderAction(data, callback)),
    deleteSlider: (id: any, callback: Function) =>
      dispatch(deleteSliderAction(id, callback)),
    setCarouselSequence: (data: any) => dispatch(sliderSequenceAction(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(BannerSlider);
