import { KTSVG } from "@src/_metronic/helpers";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { SAVING } from "@src/app/helpers/GlobalConstants";
import { CMS_HEADER_LINKS, CMS_PAGES_AND_LINK } from "@src/app/helpers/config";
import { useFetchLinksQuery } from "@src/app/hooks/queries/common";
import { Link, LinkRecord } from "@src/app/services/web/headerLinks";
import axios from "axios";
import { Field, useFormik } from "formik";
import { useEffect, useState } from "react";

import SortableTree from "@nosferatu500/react-sortable-tree";
import "@nosferatu500/react-sortable-tree/style.css";

import { Modal } from "react-bootstrap";
import Loader from "../../../common/Loader";
import AlertModal from "../../../common/Modals/AlertModal";
import { showToastMessageFailure } from "@src/app/helpers/helperFunction";
import * as Yup from "yup";
import LoadingBtn from "../../../common/LoadingBtn";
type Props = {
  headerData: any;
};

const validationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  link: Yup.string()
    .required("Link is required")
    .test("linkOrHash", "Must be a valid link or hashtag", (value) => {
      return /^(http|https):\/\/[^ "]+$/.test(value) || value === "#"; // replace with your actual regex
    })
    .trim(),
});
function HeaderLinks({ headerData }: Props) {
  const initialValues = {
    isEdit: false,
    title: "",
    link: "",
    sequenced: [],
    unSequenced: [],
  };
  const [first, setFirst] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const { isPending, error, data, refetch } = useFetchLinksQuery();
  const [isAlertModal, setIsAlertModal] = useState(null);
  const [sequenced, setSequenced] = useState<Link[]>(
    headerData.data.header.sequenced.map((item: Link) => {
      return {
        ...item,
        expanded: true,
        children: item.children.length
          ? item.children.map((x: any) => {
              return { ...x, expanded: true };
            })
          : item.children,
      };
    })
  );

  const [unSequenced, setUnSequenced] = useState<Link[]>(
    headerData.data.header.unsequenced
  );

  const [footerSequenced, setFooterSequenced] = useState<Link[]>(
    headerData.data.footer.sequenced
  );
  const [footerUnSequenced, setFooterUnSequenced] = useState<Link[]>(
    headerData.data.footer.unsequenced
  );
  useEffect(() => {
    if (!first) {
      axios
        .post(CMS_PAGES_AND_LINK, {
          header: { sequenced, unSequenced },
          footer: {
            sequenced: footerSequenced,
            unSequenced: footerUnSequenced,
          },
        })
        .then((res) => {});
    } else {
      setFirst(false);
    }
  }, [sequenced, unSequenced, footerSequenced, footerUnSequenced]);

  const [currentActiveData, setCurrentActiveData] = useState(initialValues);
  const [formVisible, setFormVisible] = useState(false);
  const toggleForm = () => setFormVisible(!formVisible);
  const onEdit = (data: any) => {
    setCurrentActiveData({ isEdit: true, ...data });
    toggleForm();
  };
  const onAdd = () => {
    setCurrentActiveData(initialValues);
    toggleForm();
  };
  const onDelete = (data: LinkRecord) => {
    setDeleting(true);
    axios.delete(`${CMS_HEADER_LINKS}/${data.id}`).then((res) => {
      setUnSequenced((prev) => prev.filter((x) => x.id !== data.id));
      setFooterUnSequenced((prev) => prev.filter((x) => x.id !== data.id));
      setIsAlertModal(null);
      setDeleting(false);
      refetch();
    });
  };
  const {
    touched,
    errors,
    submitForm,
    submitCount,
    isSubmitting,
    handleChange,
    values,
  } = useFormik({
    initialValues: currentActiveData,
    onSubmit: (values, { resetForm }) => {
      axios[`${values.isEdit ? "put" : "post"}`](CMS_HEADER_LINKS, values)
        .then((res) => {
          if (res.data.success === true) {
            if (values.isEdit) {
              setUnSequenced((prevUnSequenced) =>
                prevUnSequenced.map((item) =>
                  item.id === res.data.data.id ? res.data.data : item
                )
              );

              setFooterUnSequenced((prev) =>
                prev.map((item) =>
                  item.id === res.data.data.id ? res.data.data : item
                )
              );

              setSequenced((prevSequenced) =>
                prevSequenced.map((item) =>
                  item.id === res.data.data.id
                    ? res.data.data
                    : {
                        ...item,
                        children: item.children.map((child) =>
                          child.id === res.data.data.id ? res.data.data : child
                        ),
                      }
                )
              );
            } else {
              setUnSequenced((prevUnSequenced) => [
                ...prevUnSequenced,
                res.data.data,
              ]);
              setFooterUnSequenced((prev) => [...prev, res.data.data]);
            }
            refetch();
            toggleForm();
            resetForm();
            setCurrentActiveData(initialValues);
          }
        })
        .catch((error) => showToastMessageFailure(error.response.data.title))
        .finally(() => {
          resetForm();
        });
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
  });

  if (isPending) {
    return <Loader fullScreen />;
  }
  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <div className="d-flex justify-content-between mb-6 pt-5 align-items-center">
        <h3 className="card-title align-items-start flex-column d-flex">
          <span className="card-label fw-bold fs-3 mb-1">Links</span>
        </h3>
        <div className="card-toolbar">
          <button
            type="button"
            className="btn btn-sm btn-light-primary"
            onClick={onAdd}
          >
            <KTSVG
              path="/media/icons/duotune/arrows/arr075.svg"
              className="svg-icon-3"
            />
            Add Link
          </button>
        </div>
      </div>

      {data && data.data.length > 0 && (
        <div className="border-bottom-dashed border-bottom-1 border-gray-300 pb-4">
          <div className="fw-bold text-muted row">
            <span className="col-4">Link Title</span>
            <span className="col-4">Link </span>
            <span className="col-4 text-end">Actions</span>
          </div>
        </div>
      )}

      <div style={{ maxHeight: 225, overflowY: "scroll", padding: 10 }}>
        {data &&
          data.data.map((data: any, i: any) => {
            return (
              <div className="py-2">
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
                        onClick={() => onEdit(data)}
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
                        onClick={() => setIsAlertModal(data)}
                        title="Delete"
                      >
                        <KTSVG
                          path="/media/icons/duotune/general/gen027.svg"
                          className="svg-icon-3"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      <div className="border-top d-flex justify-content-between pt-5 align-items-center">
        <h3 className="card-title align-items-start flex-column d-flex">
          <span className="card-label fw-bold fs-3 mb-1">Header</span>
        </h3>
      </div>

      <div className="row justify-content-between">
        <div className="col-md-5 col-sm-12">
          <span className="fw-bold text-muted">Links</span>
          <div
            style={{
              height: 450,
            }}
            className="rounded border py-3 my-3"
          >
            <SortableTree
              treeData={unSequenced}
              onChange={(treeData) => {
                setUnSequenced(treeData);
              }}
              dndType="hello"
              maxDepth={0}
            />
          </div>
        </div>
        <div className="col-md-7 col-sm-12">
          <span className="fw-bold text-muted">Header Menu</span>
          <div
            className="rounded border py-3 my-3"
            style={{
              height: 450,
            }}
          >
            <SortableTree
              treeData={sequenced}
              onChange={(treeData) => {
                setSequenced(treeData);
              }}
              maxDepth={3}
              dndType="hello"
            />
          </div>
        </div>
      </div>

      <div className="border-top d-flex justify-content-between pt-5 align-items-center">
        <h3 className="card-title align-items-start flex-column d-flex">
          <span className="card-label fw-bold fs-3 mb-1">Footer</span>
        </h3>
      </div>

      <div className="row justify-content-between">
        <div className="col-md-5 col-sm-12">
          <span className="fw-bold text-muted">Links</span>
          <div
            className="rounded border py-3 my-3"
            style={{
              height: 450,
            }}
          >
            <SortableTree
              treeData={footerUnSequenced}
              onChange={(treeData) => {
                setFooterUnSequenced(treeData);
              }}
              dndType="footer"
              maxDepth={0}
            />
          </div>
        </div>
        <div className="col-md-7 col-sm-12">
          <span className="fw-bold text-muted">Footer Menu</span>
          <div
            className="rounded border py-3 my-3"
            style={{
              height: 450,
            }}
          >
            <SortableTree
              treeData={footerSequenced}
              onChange={(treeData) => {
                setFooterSequenced(treeData);
              }}
              maxDepth={0}
              dndType="footer"
            />
          </div>
        </div>
      </div>
      <AlertModal
        alertType=""
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        alertTitle="Delete Link?"
        alertBody="This link will be deleted."
        cancelBtn="Cancel"
        confirmBtn={deleting ? <LoadingBtn name="Deleting" /> : "Delete"}
        confirmFun={() => isAlertModal !== null && onDelete(isAlertModal)}
        show={isAlertModal !== null}
        onHide={() => setIsAlertModal(null)}
        cancelFun={() => setIsAlertModal(null)}
        isDelete
      />

      <CanvasModal
        cancelFun={toggleForm}
        cancelBtn="Close"
        show={formVisible}
        onHide={toggleForm}
        isButtons={false}
        scrollable={true}
        dialogClassName="modal-lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="modal-title h4">
              {values["isEdit"] ? "Edit" : `Add`} Link
            </div>
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {
            <form onSubmit={submitForm}>
              <div>
                <fieldset disabled={isSubmitting}>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`title`}
                    >
                      Link title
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
                        placeholder={`Link Title`}
                        onChange={handleChange}
                        value={values["title"]}
                      />
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">{errors["title"]}</div>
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
                        onChange={handleChange}
                        value={values["link"]}
                      />
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">{errors["link"]}</div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-end mt-7">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={isSubmitting}
                      onClick={submitForm}
                    >
                      {isSubmitting ? SAVING : "Save"}
                    </button>
                  </div>
                </fieldset>
              </div>
            </form>
          }
        </Modal.Body>
      </CanvasModal>
    </div>
  );
}

export default HeaderLinks;
