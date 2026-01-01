import { KTSVG } from "../../../../../_metronic/helpers";
import { connect } from "react-redux";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  addGalleryItemAction,
  deleteGalleryItemAction,
  gallerySequenceAction,
  getDetailsAction,
  getGalleryItemByIdAction,
  getGalleryItemsAction,
} from "../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { ErrorMessage, Field, Formik } from "formik";
import { InputImage } from "../../common/InputImage/InputImage";
import Loader from "../../common/Loader";
import { Sortable } from "@shopify/draggable";
import * as Yup from "yup";
import { SAVING } from "../../../../helpers/GlobalConstants";
import SeoFields from "./SeoFields";
import {
  getCachedImage,
  replaceImage,
  scrollToTarget,
} from "@src/app/helpers/helperFunction";
import { Modal } from "react-bootstrap";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
export interface props {
  values: any;
  setFieldValue: any;
  onChangeFun: Function;
  errGalleryItem: any;
  galleryItems: any;
  loadingGallery: boolean;
  deleteGalleryItems: Function;
  addGalleryItems: Function;
  getGalleryItems: Function;
  getGalleryById: Function;
  galleryById: any;
  setGallerySequence: Function;
  errors: any;
  touched: any;
  getDetails: Function;
  adding: boolean;
  deleting: boolean;
  loading: boolean;
}

const Gallery: React.FC<props> = ({
  values,
  setFieldValue,
  onChangeFun,
  getGalleryItems,
  deleteGalleryItems,
  addGalleryItems,
  errGalleryItem,
  galleryItems,
  loadingGallery,
  getGalleryById,
  galleryById,
  setGallerySequence,
  touched,
  errors,
  getDetails,
  adding,
  deleting,
  loading,
}) => {
  const containerRef = useRef(null);
  const [newSequence, setNewSequence] = useState<any>([]);
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState(false);
  const galleryFormRef: any = useRef(null);
  const [submitCount, setSubmitCount] = useState(0);
  useEffect(() => {
    getGalleryItems();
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

      setGallerySequence(updatedSequence);

      const getGalleryItem = (amount: any) => {
        return updatedSequence
          .slice(0, amount)
          .map((sequence: any) => {
            return galleryItems?.find((itemId: any) => {
              return itemId.id == sequence.id;
            });
          })
          .map((item: any) => {
            return ` ${item.name}`;
          })
          .toString();
      };

      setFieldValue(
        "galleryPageDesc",
        `Image gallery by  ${values.siteTitle} ${getGalleryItem(5)}`
      );
      setFieldValue("galleryPageKeyword", getGalleryItem(3));
    });

    return () => {
      sortable.destroy();
    };
  }, [containerRef.current, galleryItems]);

  const validationSchema = Yup.object().shape({
    name: Yup.string().trim().required("Image Name is required"),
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

    addGalleryItems(formData, () => {
      getGalleryItems();
      setShowForm(false);
      getDetails();
      resetForm();
    });
  };

  const onAdd = () => {
    setShowForm(true);
    setEdit(false);
  };

  const onClose = () => {
    setShowForm(false);
  };

  const onEdit = async (id: any) => {
    setEdit(true);
    setShowForm(true);
    await getGalleryById(id);
    await scrollToTarget(galleryFormRef);
  };

  const onDelete = (id: any) => {
    deleteGalleryItems(id, () => {
      getGalleryItems();
      getDetails();
    });
  };

  const initialValues = { name: "", image: "", imagePath: "" };

  useEffect(() => {
    const getKeywords = (amount: number) => {
      return (
        galleryItems &&
        galleryItems
          ?.slice(0, amount)
          ?.map((image: any) => {
            return ` ${image.name}`;
          })
          .toString()
      );
    };

    setFieldValue(
      "galleryPageDesc",
      `Image gallery by ${values.siteTitle} ${getKeywords(5)}`
    );
    setFieldValue("galleryPageKeyword", getKeywords(3));
  }, [galleryItems]);

  return (
    <>
      <div className={``}>
        <div className=" d-flex justify-content-between mb-6 align-items-center  mt-3">
          <h3 className="card-title align-items-start flex-column m-0">
            <span className="card-label fw-bold fs-3 mb-1">Gallery</span>

            <div className="d-flex">
              {/* <label
                htmlFor={`galleryOnHome`}
                className="text-muted mt-1 fw-semibold fs-7 me-4  "
              >
                Display On Home Page
              </label> */}
              {/* <div className="d-flex align-items-center">
                <div className="form-check form-check-solid form-switch form-switch-sm form-check-custom fv-row">
                  <Field
                    className="form-check-input"
                    type="checkbox"
                    name="galleryOnHome"
                    id="galleryOnHome"
                  />
                  <label className="form-check-label"></label>
                </div>
              </div> */}
            </div>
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
              Add Image
            </button>
          </div>
        </div>
        <div className="">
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
                  {" "}
                  {`${edit ? "Edit" : "Add"}`} Gallery
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {loading ? (
                <Loader />
              ) : (
                <Formik
                  initialValues={
                    edit ? galleryById && galleryById : initialValues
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
                      <>
                        <div
                          className=""
                          ref={galleryFormRef}
                          onKeyDown={(
                            e: React.KeyboardEvent<HTMLInputElement>
                          ) => {
                            if (e.key === "Enter" || e.keyCode === 13) {
                              submitForm();
                              setSubmitCount(submitCount);
                            }
                          }}
                        >
                          <fieldset disabled={adding}>
                            <div className="row mb-6">
                              <label
                                className="col-lg-4 col-form-label fw-bold fs-6 required"
                                htmlFor={`name`}
                              >
                                Image Name
                              </label>
                              <div className="col-lg-8 fv-row">
                                <Field
                                  type="text"
                                  autoFocus
                                  name={`name`}
                                  className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                    touched["name"] &&
                                    errors["name"] &&
                                    "is-invalid inValidBorder"
                                  }`}
                                  placeholder={`Image Name`}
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
                                disabled={adding}
                                className="btn btn-primary btn-sm"
                                onClick={submitForm}
                              >
                                {adding ? SAVING : "Save"}
                              </button>
                            </div>
                          </fieldset>
                        </div>
                      </>
                    )
                  )}
                </Formik>
              )}
            </Modal.Body>
          </CanvasModal>

          {/* Gallery Item */}
          {deleting ? (
            <Loader />
          ) : (
            <div className="row g-3 g-lg-6 draggable-zone" ref={containerRef}>
              {loadingGallery ? (
                <Loader />
              ) : (
                <>
                  {galleryItems &&
                    galleryItems.map((data: any, i: any) => {
                      return (
                        <div
                          key={i}
                          className="col-lg-3 col-md-4 col-sm-6 col-12 draggable  mb-6"
                          data-id={data.id}
                        >
                          <div
                            className={`card border  min-h-250px min-h-sm-300px draggable-handle`}
                          >
                            <div className="card-header border-0 p-5 flex-nowrap">
                              <h3 className="card-title align-items-start flex-column text-truncate card-heading">
                                <span className="card-label text-truncate overflow-hidden w-100 fw-bold fs-4 mb-1">
                                  {data.name}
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
                                    className="svg-icon-3 me-0"
                                  />
                                </button>
                              </div>
                            </div>

                            <div className="d-flex flex-column">
                              <div className="d-flex justify-content-center align-items-center">
                                <div className="product-card-img-wrapper">
                                  <img
                                    alt={`${data.name}`}
                                    src={`${data.imagePath}?v=${Math.random()}`}
                                    onError={(err: any) => replaceImage(err)}
                                    className="object-fit-cover product-img rounded"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </>
              )}
            </div>
          )}

          {/* Seo */}
          <div className="mt-8">
            <SeoFields
              titleField="galleryPageTitle"
              descField="galleryPageDesc"
              keywordField="galleryPageKeyword"
              slugField="galleryPageSlug"
            />
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingGallery: state.getGalleryItemsReducer.loading,
    galleryItems: state.getGalleryItemsReducer.galleryItems,
    errGalleryItem: state.getGalleryItemsReducer.error,

    galleryById: state.getGalleryByIdReducer.galleryById,
    loading: state.getGalleryByIdReducer.loading,

    adding: state.galleryReducer.addGalleryLoading,
    deleting: state.galleryReducer.deleteGalleryLoading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getGalleryItems: () => dispatch(getGalleryItemsAction()),
    getGalleryById: (id: any) => dispatch(getGalleryItemByIdAction(id)),
    addGalleryItems: (data: any, callback: Function) =>
      dispatch(addGalleryItemAction(data, callback)),
    deleteGalleryItems: (id: any, callback: Function) =>
      dispatch(deleteGalleryItemAction(id, callback)),
    setGallerySequence: (data: any) => dispatch(gallerySequenceAction(data)),

    getDetails: () => dispatch(getDetailsAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Gallery);
