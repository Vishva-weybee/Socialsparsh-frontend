import { useEffect, useRef, useState } from "react";
import { KTSVG } from "../../../../../../_metronic/helpers";
import { ErrorMessage, Field, Formik } from "formik";
import { connect } from "react-redux";
import { Sortable } from "@shopify/draggable";
import * as Yup from "yup";
import {
  addFooterTextLinkAction,
  deleteFooterTextLinkAction,
  footerTextLinkSequenceAction,
  getFooterTextLinkAction,
  getFooterTextLinkByIdAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { SAVING } from "../../../../../helpers/GlobalConstants";
import {
  getCorrectLinkUrl,
  scrollToTarget,
} from "@src/app/helpers/helperFunction";
import Loader from "../../../common/Loader";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
export interface props {
  getTextLink: Function;
  loadingTextLink: boolean;
  textLink: any;
  errTextLink: any;

  addTextLink: Function;
  deleteTextLink: Function;

  textLinkById: any;
  getTextLinkById: Function;
  setfooterTextLinkSequence: Function;

  adding: boolean;
  deleting: boolean;

  errors: any;
  touched: any;
  loading: boolean;
}

const FooterLinks: React.FC<props> = ({
  addTextLink,
  deleteTextLink,
  setfooterTextLinkSequence,
  getTextLinkById,
  textLinkById,
  getTextLink,
  loadingTextLink,
  textLink,
  touched,
  errors,
  adding,
  deleting,
  loading,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState(false);
  const [newSequence, setNewSequence] = useState<any>([]);
  const containerRef = useRef(null);
  const footerLinksRef: any = useState(null);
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

      setfooterTextLinkSequence(updatedSequence);
    });

    return () => {
      sortable.destroy();
    };
  }, [containerRef.current]);

  // useEffect(() => {
  //   getTextLink();
  // }, []);

  const validationSchema = Yup.object().shape({
    linkTitle: Yup.string().trim().required("Link Title is required"),
    link: Yup.string()
      .trim()
      .test("checkUrl", "Incorrect URL Format.", function (value) {
        return getCorrectLinkUrl(value);
      })
      .required("Link is required."),
  });

  const handleSubmit = (values: any, resetForm: any) => {
    addTextLink(values, () => {
      getTextLink();
      setShowForm(false);
      resetForm();
      setEdit(false);
    });
  };

  const onAdd = () => {
    setShowForm(true);
  };

  const onClose = () => {
    setShowForm(false);
    setEdit(false);
  };

  const onEdit = async (id: any) => {
    getTextLinkById(id);
    setEdit(true);
    setShowForm(true);
    await scrollToTarget(footerLinksRef);
  };

  const onDelete = (id: any) => {
    deleteTextLink(id, () => {
      getTextLink();
    });
  };

  return (
    <div className={`border-bottom mb-3`}>
      <div className="  d-flex justify-content-between mb-6 pt-5 align-items-center">
        <h3 className="card-title align-items-start flex-column d-flex">
          <span className="card-label fw-bold fs-3 mb-1">Footer Links</span>
          {/* <span className="text-muted mt-1 fw-semibold fs-7">
            Links to display on footer
          </span> */}
        </h3>
        {/* <div className="card-toolbar">
          <button
            type="button"
            className="btn btn-sm btn-light-primary"
            onClick={onAdd}
          >
            <KTSVG
              path="/media/icons/duotune/arrows/arr075.svg"
              className="svg-icon-3"
            />
            {`${edit ? "Edit" : "Add"}`} Link
          </button>
        </div> */}
      </div>
      <div>
        <div className="row mb-6">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Links Section Title
          </label>
          <div className="col-lg-8 fv-row">
            <Field
              type="text"
              name={`footerTitle`}
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder={`Footer Links Title`}
            />
          </div>
        </div>

        {/* <CanvasModal
          cancelFun={onClose}
          cancelBtn="Close"
          show={showForm}
          onHide={onClose}
          isButtons={false}
          scrollable={true}
          dialogClassName="modal-lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>
              <div className="modal-title h4">Add Link</div>
            </Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {loading ? (
              <Loader />
            ) : (
              <Formik
                initialValues={
                  edit ? textLinkById && textLinkById : initialValues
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
                      ref={footerLinksRef}
                      onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === "Enter" || e.keyCode === 13) {
                          submitForm();
                        }
                      }}
                    >
                      <fieldset disabled={adding}>
                        <div className="row mb-6">
                          <label
                            className="col-lg-4 col-form-label fw-bold fs-6 required"
                            htmlFor={`linkTitle`}
                          >
                            Link Title
                          </label>
                          <div className="col-lg-8 fv-row">
                            <Field
                              autoFocus
                              type="text"
                              name={`linkTitle`}
                              className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                touched["linkTitle"] &&
                                errors["linkTitle"] &&
                                "is-invalid inValidBorder"
                              }`}
                              placeholder={`Title`}
                            />
                            <div className="fv-plugins-message-container">
                              <ErrorMessage
                                name={`linkTitle`}
                                component="div"
                                className="fv-help-block"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <label
                            className="col-lg-4 col-form-label fw-bold fs-6 required"
                            htmlFor={`link`}
                          >
                            Link
                          </label>
                          <div className="col-lg-8 fv-row">
                            <Field
                              type="text"
                              name={`link`}
                              className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                touched["link"] &&
                                errors["link"] &&
                                "is-invalid inValidBorder"
                              }`}
                              placeholder={`Link Ex. https://socialsparsh.com/`}
                            />
                            <div className="fv-plugins-message-container">
                              <ErrorMessage
                                name={`link`}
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
        </CanvasModal> */}

        {/* <div>
          {textLink && textLink.length > 0 && (
            <div className="border-bottom-dashed border-bottom-1 border-gray-300 pb-4">
              <div className="fw-bold text-muted row">
                <span className="col-4">Link Title</span>
                <span className="col-4">Link </span>
                <span className="col-4 text-end">Actions</span>
              </div>
            </div>
          )}

          <div className="draggable-zone" ref={containerRef}>
            {loadingTextLink || deleting ? (
              <Loader />
            ) : (
              <>
                {textLink &&
                  textLink.map((data: any, i: any) => {
                    return (
                      <div className="draggable py-2" data-id={data.id} key={i}>
                        <div className="row align-items-center p-0">
                          <div className="col-4">
                            <a
                              href="#"
                              className="text-dark fw-bold text-hover-primary fs-6"
                            >
                              {data.linkTitle}
                            </a>
                          </div>
                          <div className="col-4">
                            <a
                              href={data.link}
                              className="text-dark fw-bold text-hover-primary d-block fs-6"
                              target="_blank"
                            >
                              {data.link}
                            </a>
                          </div>
                          <div className="col-4">
                            <div className="d-flex justify-content-end flex-shrink-0 py-2">
                              <button
                                type="button"
                                className="btn btn-icon btn-bg-light btn-active-light-warning btn-sm me-1 no-drag"
                                onClick={() => onEdit(data.id)}
                                title="Edit"
                              >
                                <KTSVG
                                  path="/media/icons/duotune/art/art005.svg"
                                  className="svg-icon-3"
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
                              <a
                                className="btn btn-icon btn-bg-light btn-active-light-primary btn-sm me-1 draggable-handle"
                                title="Drag to change sequence"
                              >
                                <KTSVG
                                  path="/media/icons/duotune/abstract/abs015.svg"
                                  className="svg-icon-3"
                                />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </>
            )}
          </div>
        </div> */}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingTextLink: state.getTextLinkReducer.loading,
    textLink: state.getTextLinkReducer.textLink,
    errTextLink: state.getTextLinkReducer.error,

    adding: state.textLinkReducer.addTextLinkLoading,
    deleting: state.textLinkReducer.deleteTextLinkLoading,
    loading: state.getTextLinkByIdReducer.loading,

    textLinkById: state.getTextLinkByIdReducer.textLinkById,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getTextLink: () => dispatch(getFooterTextLinkAction()),
    getTextLinkById: (id: any) => dispatch(getFooterTextLinkByIdAction(id)),
    addTextLink: (data: any, callback: Function) =>
      dispatch(addFooterTextLinkAction(data, callback)),
    deleteTextLink: (id: any, callback: Function) =>
      dispatch(deleteFooterTextLinkAction(id, callback)),
    setfooterTextLinkSequence: (data: any) =>
      dispatch(footerTextLinkSequenceAction(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(FooterLinks);
