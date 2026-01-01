import { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import { KTSVG } from "../../../../../../_metronic/helpers";
import {
  ErrorMessage,
  Field,
  Formik,
  FormikHelpers,
  FormikValues,
} from "formik";
import { Sortable } from "@shopify/draggable";
import {
  addCounterAction,
  counterSequenceAction,
  deleteCounterAction,
  getCounterAction,
  getCounterByIdAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import * as Yup from "yup";
import {
  blockInvalidChar,
  handleKeyDown,
  scrollToTarget,
} from "../../../../../helpers/helperFunction";
import { SAVING } from "../../../../../helpers/GlobalConstants";
import Loader from "../../../common/Loader";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";

export interface props {
  deleteCounter: Function;
  addCounter: Function;
  getCounter: Function;
  errCounter: any;
  counter: any;
  loadingCounter: boolean;
  getCounterById: Function;
  counterById: any;
  setCounterSequence: Function;
  touched: any;
  errors: any;
  deleting: boolean;
  adding: boolean;
  loading: boolean;
}

const Counter: React.FC<props> = ({
  counter,
  loadingCounter,
  errCounter,
  getCounter,
  deleteCounter,
  addCounter,
  counterById,
  getCounterById,
  setCounterSequence,
  touched,
  errors,
  deleting,
  adding,
  loading,
}) => {
  const containerRef = useRef(null);
  const [showCounterForm, setShowCounterForm] = useState<boolean>(false);
  const [counterEdit, setCounterEdit] = useState<boolean>(false);
  const [newSequence, setNewSequence] = useState<any>([]);
  const counterFormRef = useRef<any>(null);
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
      setCounterSequence(updatedSequence);
    });

    return () => {
      sortable.destroy();
    };
  }, [containerRef.current]);

  useEffect(() => {
    getCounter();
  }, []);

  const validationSchema = Yup.object().shape({
    title: Yup.string().trim().required("Title is required"),
    count: Yup.string().trim().required("Count is required"),
  });

  const handleSubmit = (values: any, resetForm: any) => {
    addCounter(values, () => {
      getCounter();
      setShowCounterForm(false);
      resetForm();
      setCounterEdit(false);
    });
  };

  const onAdd = () => {
    setShowCounterForm(true);
    setCounterEdit(false);
  };

  const onClose = () => {
    setShowCounterForm(false);
  };

  const onEdit = async (id: any) => {
    setShowCounterForm(true);
    await getCounterById(id);
    setCounterEdit(true);
    await scrollToTarget(counterFormRef);
  };

  const onDelete = (id: any) => {
    deleteCounter(id, () => {
      getCounter();
    });
  };

  const initialValues = { title: "", count: "" };

  return (
    <>
      <div className={`mb-5 mb-xl-8 border-top`}>
        <div className="border-0 pt-5 d-flex justify-content-between mb-6 align-items-center">
          <h3 className="card-title align-items-start flex-column m-0 d-flex">
            <span className="card-label fw-bold fs-3 mb-1">Counter</span>
            <span className="text-muted mt-1 fw-semibold fs-7">
              You can add upto 4 counters
            </span>
          </h3>
          {counter.length < 4 && (
            <div
              className="card-toolbar"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-trigger="hover"
              title="Click to add a user"
            >
              <button
                className="btn btn-sm btn-light-primary"
                onClick={onAdd}
                type="button"
              >
                <KTSVG
                  path="/media/icons/duotune/arrows/arr075.svg"
                  className="svg-icon-3"
                />
                Add Counter
              </button>
            </div>
          )}
        </div>

        <div className="">
          {/* Counter Title */}
          <div className="row mb-6">
            <label className="col-lg-4 col-form-label fw-bold fs-6">
              Counter Section Title
            </label>
            <div className="col-lg-8 fv-row">
              <Field
                type="text"
                name={`counterTitle`}
                className={`form-control form-control-lg form-control-solid input-focus-border-line 
 
              `}
                placeholder={`Counter Title Ex. Our Achievements / Our Strengths`}
              />
            </div>
          </div>

          <CanvasModal
            cancelFun={onClose}
            cancelBtn="Close"
            show={showCounterForm}
            onHide={onClose}
            isButtons={false}
            scrollable={true}
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="modal-title h4">
                  {`${counterEdit ? "Edit" : "Add"}`} Counter
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {loading ? (
                <Loader />
              ) : (
                <Formik
                  initialValues={
                    counterEdit ? counterById && counterById : initialValues
                  }
                  onSubmit={(values, { resetForm }) => {
                    handleSubmit(values, resetForm);
                  }}
                  enableReinitialize
                  validationSchema={validationSchema}
                  validateOnBlur={submitCount > 0 ? true : false}
                  validateOnChange={submitCount > 0 ? true : false}
                >
                  {({ touched, errors, submitForm, submitCount }) => (
                    setSubmitCount(submitCount),
                    (
                      <div
                        className=""
                        ref={counterFormRef}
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
                              htmlFor={`title`}
                            >
                              Title
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                autoFocus
                                type="text"
                                name={`title`}
                                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                  touched["title"] &&
                                  errors["title"] &&
                                  "is-invalid inValidBorder"
                                }`}
                                placeholder={`Title`}
                              />
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`title`}
                                  component="div"
                                  className="fv-help-block"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="row">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6 required"
                              htmlFor={`count`}
                            >
                              Count
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                type="text"
                                name={`count`}
                                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                  touched["count"] &&
                                  errors["count"] &&
                                  "is-invalid inValidBorder"
                                }`}
                                placeholder={`Count`}
                              />
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`count`}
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
                              onClick={submitForm}
                              disabled={adding}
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

          <div>
            {counter && counter.length > 0 && (
              <div className="border-bottom-dashed border-bottom-1 border-gray-300 pb-4">
                <div className="fw-bold text-muted row">
                  <span className="col-4">Title</span>
                  <span className="col-4">Count</span>
                  <span className="col-4 text-end">Actions</span>
                </div>
              </div>
            )}
            <div className={`draggable-zone `} ref={containerRef}>
              {loadingCounter || deleting ? (
                <div className="mt-7">
                  <Loader />
                </div>
              ) : (
                <>
                  {counter &&
                    counter?.map((data: any, i: any) => {
                      return (
                        <div
                          className={`draggable py-2`}
                          data-id={data.id}
                          key={i}
                        >
                          <div className="row align-items-center p-0">
                            <div className="col-4">
                              <a
                                href="#"
                                className="text-dark fw-bold text-hover-primary fs-6"
                              >
                                {data.title}
                              </a>
                            </div>
                            <div className="col-4">
                              <a
                                href="#"
                                className="text-dark fw-bold text-hover-primary d-block fs-6"
                              >
                                {data.count}
                              </a>
                            </div>
                            <div className="col-4">
                              <div className="d-flex justify-content-end flex-shrink-0 py-2">
                                <button
                                  type="button"
                                  className="btn btn-icon btn-bg-light btn-active-light-warning  btn-sm me-1"
                                  onClick={() => onEdit(data.id)}
                                  title="Edit"
                                >
                                  <KTSVG
                                    path="/media/icons/duotune/art/art005.svg"
                                    className="svg-icon-3 no-drag"
                                  />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-icon btn-bg-light btn-active-light-danger btn-sm me-1 no-drag"
                                  onClick={() => onDelete(data.id)}
                                  title="Delete"
                                >
                                  <KTSVG
                                    path="/media/icons/duotune/general/gen027.svg"
                                    className="svg-icon-3"
                                  />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-icon btn-bg-light  btn-active-light-primary btn-sm me-1 draggable-handle"
                                  title="Drag to change sequence"
                                >
                                  <KTSVG
                                    path="/media/icons/duotune/abstract/abs015.svg"
                                    className="svg-icon-3"
                                  />
                                </button>
                              </div>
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
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingCounter: state.getCounterReducer.loading,
    counter: state.getCounterReducer.counter,
    errCounter: state.getCounterReducer.error,

    adding: state.counterReducer.addCounterLoading,
    deleting: state.counterReducer.deleteCounterLoading,

    counterById: state.getCounterByIdReducer.counterById,
    loading: state.getCounterByIdReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getCounter: () => dispatch(getCounterAction()),
    addCounter: (data: any, callback: Function) =>
      dispatch(addCounterAction(data, callback)),
    deleteCounter: (id: any, callback: Function) =>
      dispatch(deleteCounterAction(id, callback)),

    getCounterById: (id: any) => dispatch(getCounterByIdAction(id)),
    setCounterSequence: (data: any) => dispatch(counterSequenceAction(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Counter);
