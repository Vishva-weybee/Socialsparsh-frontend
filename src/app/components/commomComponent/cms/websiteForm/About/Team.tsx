import { KTSVG } from "../../../../../../_metronic/helpers";
import { useEffect, useMemo, useRef, useState } from "react";
import { ErrorMessage, Field, Formik } from "formik";
import { connect } from "react-redux";
import { Sortable } from "@shopify/draggable";
import {
  addTeamAction,
  deleteTeamAction,
  getTeamAction,
  getTeamByIdAction,
  teamSequenceAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { InputImage } from "../../../common/InputImage/InputImage";
import * as Yup from "yup";
import { SAVING } from "../../../../../helpers/GlobalConstants";
import Loader from "../../../common/Loader";
import {
  getCachedImage,
  scrollToTarget,
} from "@src/app/helpers/helperFunction";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
export interface props {
  addTeam: Function;
  deleteTeam: Function;
  getTeam: Function;
  loadingTeam: boolean;
  team: any;
  errTeam: any;
  getTeamById: Function;
  teamById: any;
  setTeamSequence: Function;
  errors: any;
  touched: any;
  adding: boolean;
  deleting: boolean;
  loading: boolean;
}

const Team: React.FC<props> = ({
  getTeam,
  addTeam,
  deleteTeam,
  team,
  getTeamById,
  teamById,
  setTeamSequence,
  adding,
  deleting,
  loading,
}) => {
  const containerRef = useRef(null);
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [editTeam, setEditTeam] = useState(false);
  const [newSequence, setNewSequence] = useState<any>([]);
  const teamFormRef = useRef<any>(null);
  const [submitCount, setSubmitCount] = useState(0);

  const initialValues = { designation: "", image: "", name: "", imagePath: "" };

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
      setTeamSequence(updatedSequence);
    });
    return () => {
      sortable.destroy();
    };
  }, [containerRef]);

  useEffect(() => {
    getTeam();
  }, []);

  const validationSchema = Yup.object().shape({
    name: Yup.string().trim().required("Name is required"),
    image: Yup.mixed()
      .nullable()
      .test("required", "Image is required", (value: any) => {
        let req: any;
        if (editTeam) req = true;
        if (value) req = true;
        return req;
      })
      .test("is-valid-type", "Invalid image format", (value: any) => {
        if (!editTeam) {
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
      if (value == null) {
        return;
      } else if (typeof value == "string") {
        formData.append(key, value.trim());
      } else {
        formData.append(key, value);
      }
    });

    addTeam(formData, () => {
      getTeam();
      setShowTeamForm(false);
      setEditTeam(false);
      resetForm();
    });
  };

  const onAdd = () => {
    setShowTeamForm(true);
    setEditTeam(false);
  };

  const onClose = () => {
    setShowTeamForm(false);
  };

  const onEdit = async (id: any) => {
    setEditTeam(true);
    setShowTeamForm(true);
    await getTeamById(id);
    await scrollToTarget(teamFormRef);
  };

  const onDelete = (id: any) => {
    deleteTeam(id, () => {
      getTeam();
    });
  };

  return (
    <>
      <div className={`mb-5 mb-xl-8`}>
        <div className="border-top pt-5 d-flex align-items-center justify-content-between mb-6">
          <h3 className="card-title align-items-start flex-column m-0">
            <span className="card-label fw-bold fs-3 mb-1">Team</span>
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
              Add Team
            </button>
          </div>
        </div>
        {/* Team Title */}
        <div className="row mb-6">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Team Section Title
          </label>
          <div className="col-lg-8 fv-row">
            <Field
              type="text"
              name={`teamTitle`}
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder={`Team Section Title`}
            />
          </div>
        </div>
        <>
          <CanvasModal
            cancelFun={onClose}
            cancelBtn="Close"
            show={showTeamForm}
            onHide={onClose}
            isButtons={false}
            scrollable={true}
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="modal-title h4">
                  {`${editTeam ? "Edit" : "Add"}`} Team
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {loading ? (
                <Loader />
              ) : (
                <Formik
                  initialValues={
                    editTeam ? teamById && teamById : initialValues
                  }
                  initialTouched={{ name: false }}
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
                        ref={teamFormRef}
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
                                id="name"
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

                          <div className="row">
                            <label
                              className="col-lg-4 col-form-label fw-bold fs-6"
                              htmlFor={`designation`}
                            >
                              Designation
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                type="text"
                                name={`designation`}
                                className="form-control form-control-lg form-control-solid input-focus-border-line"
                                placeholder={`designation`}
                              />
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
            <div className="row g-6 g-xl-9 draggable-zone" ref={containerRef}>
              {team &&
                team?.map((data: any, i: any) => {
                  return (
                    <div
                      className="col-6 col-md-4 draggable"
                      data-id={data.id}
                      key={i}
                    >
                      <div className="d-flex flex-center flex-column p-4 border draggable-handle">
                        <div className="mb-5">
                          <div className="symbol symbol-100px symbol-circle">
                            <img
                              alt="Pic"
                              src={`${data.imagePath}?v=${Math.random()}`}
                            />
                          </div>
                        </div>

                        <a
                          href="#"
                          className="fs-4 text-gray-800 text-hover-primary fw-bolder mb-0"
                        >
                          {data.name}
                        </a>

                        <div className="fw-bold text-gray-400 mb-6 text-center">
                          {data.designation}
                        </div>

                        <div className="d-flex align-items-center mb-5">
                          <button
                            type="button"
                            className="btn btn-sm btn-light btn-color-muted btn-active-light-warning px-4 py-2 me-4 no-drag"
                            onClick={() => onEdit(data.id)}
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
                            onClick={() => onDelete(data.id)}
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
                  );
                })}
            </div>
          )}
        </>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingTeam: state.getTeamReducer.loading,
    team: state.getTeamReducer.team,
    errTeam: state.getTeamReducer.error,

    teamById: state.getTeamByIdReducer.teamById,
    loading: state.getTeamByIdReducer.loading,

    adding: state.teamReducer.addTeamLoading,
    deleting: state.teamReducer.deleteTeamLoading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getTeam: () => dispatch(getTeamAction()),
    getTeamById: (id: any) => dispatch(getTeamByIdAction(id)),
    addTeam: (data: any, callback: Function) =>
      dispatch(addTeamAction(data, callback)),
    deleteTeam: (id: any, callback: Function) =>
      dispatch(deleteTeamAction(id, callback)),
    setTeamSequence: (data: any) => dispatch(teamSequenceAction(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Team);
