import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import {
  addBusinessCatAction,
  getBusinessCatAction,
} from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Modal } from "react-bootstrap";
import { connect } from "react-redux";
import * as Yup from "yup";
import Select from "react-select";
import { SAVING } from "@src/app/helpers/GlobalConstants";
import { InputImage } from "../../../common/InputImage/InputImage";
import axios from "axios";
import { CMS_USER_IMG } from "@src/app/helpers/config";
import { useEffect, useRef, useState } from "react";
import { KTSVG } from "@src/_metronic/helpers";

interface props {
  category: any;
  onEdit: Function;
  onDelete: Function;
  setEditCat: any;
  editCat: any;
  errBusinessCat: any;
  businessCat: any;
  loadingBusinessCat: boolean;
  getBusinessCat: Function;
  addBusinessCat: Function;
  addCatLoading: boolean;
  ref: any;
}
interface formObject {
  [key: string]: any;
}

function EditCategory({
  category,
  onEdit,
  onDelete,
  setEditCat,
  editCat,
  businessCat,
  getBusinessCat,
  addBusinessCat,
  addCatLoading,
  ref
}: props) {
  const fileRef = useRef<formObject>();
  const [uploading, setUploading] = useState(false);

  const validateEditCat = Yup.object().shape({
    categoryName: Yup.string().required("Required"),
  });

  const options = businessCat?.data?.flatMap((cat: any) => {
    if (category.isParentCategory) {
      return [];
    } else if (
      category.id != cat.id &&
      cat.parentCategoryId == null &&
      cat.products.length === 0
    ) {
      return {
        label: cat.categoryName,
        value: cat.id,
      };
    } else {
      return [];
    }
  });

  const onChangeFun = async (
    event: any,
    name: any,
    setFieldValue: Function
  ) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    try {
      const { data } = await axios.post(`${CMS_USER_IMG}`, formData);
      await setFieldValue(name, data.data);
      setUploading(false);
    } catch (err: any) {}
  };

  const defaultOption =
    category.parentCategoryId !== null
      ? { value: category.parentCategoryId, label: category.parentCategory }
      : null;

  return (
    <>
      <CanvasModal
        cancelFun={() => {
          setEditCat({ id: null, catAdd: true });
        }}
        cancelBtn="Close"
        show={editCat.catAdd && editCat.id == category.id}
        onHide={() => {
          if(!addCatLoading)
            {
          setEditCat({ id: null, catAdd: true });
            }
        }}
        isButtons={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="modal-title h4">Edit Category</div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            enableReinitialize
            initialValues={{
              id: category.id,
              categoryName: category.categoryName,
              products: category.products,
              isParentCategory: category.isParentCategory,
              parentCategoryId: category.parentCategoryId,
              categoryImage: category.categoryImage,
            }}
            validationSchema={validateEditCat}
            onSubmit={() => {}}
          >
            {({ errors, touched, resetForm, values, setFieldValue }) => (
              <Form className="form">
                <div className="row mb-6">
                  <label
                    className="col-lg-4 col-form-label fw-bold fs-6 required"
                    htmlFor="categoryName"
                  >
                    Category Name
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      autoFocus
                      type="text"
                      name="categoryName"
                      placeholder="Category Name"
                      className={`form-control form-control-lg form-control-solid mb-lg-0 w-100 input-focus-border-line ${
                        touched.categoryName && errors.categoryName
                          ? "is-invalid inValidBorder"
                          : "border-0"
                      }`}
                    />
                  </div>
                </div>

                <div className="row mb-6">
                  <label
                    className="col-lg-4 col-form-label fw-bold fs-6"
                    htmlFor="categoryName"
                  >
                    Category Image
                  </label>
                  <div className="col-lg-8 fv-row">
                    <InputImage
                      onChangeFun={(e: any) =>
                        onChangeFun(e, "categoryImage", setFieldValue)
                      }
                      name="categoryImage"
                      defaultValue={values.categoryImage || ""}
                      setFieldValue={setFieldValue}
                      refrence={fileRef}
                      disabled={false}
                      isDeletable={values.categoryImage}
                      deleteFun={() => setFieldValue("categoryImage", null)}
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

                <div className="row mb-6">
                  <label
                    className="col-lg-4 col-form-label fw-bold fs-6"
                    htmlFor="categoryName"
                  >
                    Parent Category
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Select
                      placeholder="Select Parent Category"
                      options={options}
                      defaultValue={defaultOption}
                      menuPlacement="auto"
                      onChange={(selected: any) => {
                        setFieldValue("parentCategoryId", selected.value);
                      }}
                    />
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-end mt-7">
                  <button
                    className="btn btn-primary btn-sm"
                    type="button"
                    disabled={addCatLoading || uploading}
                    onClick={() => {
                      addBusinessCat(
                        businessCat?.data?.map((cat: any, i: any) => {
                          if (
                            i ==
                            businessCat?.data?.findIndex(
                              (cat: any) => cat.id == editCat.id
                            )
                          ) {
                            return {
                              ...cat,
                              categoryName: values.categoryName,
                              parentCategoryId: values.parentCategoryId,
                              categoryImage: values.categoryImage,
                            };
                          } else return cat;
                        }),
                        () => {
                          resetForm();
                          setEditCat({
                            id: null,
                            catAdd: false,
                          });
                          getBusinessCat();
                        }
                      );
                    }}
                  >
                    {addCatLoading ? SAVING : "Save"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </CanvasModal>

      <div
        className={` d-flex justify-content-between align-items-center`}
        ref={(el: any) => (ref = el)}
      >
        <div className="card-title align-items-start flex-column m-0">
          <span
            className={`card-label fw-bold fs-3 mb-1 ${
              category.parentCategoryId == null ? "text-primary" : ""
            }`}
          >
            {category.categoryName}
          </span>
          {category.parentCategoryId !== null && (
            <span className=" ms-2 text-muted fw-semibold fs-7">
              {defaultOption?.label}
            </span>
          )}
        </div>
        <div
          className=" d-flex align-items-center position-absolute"
          style={{ right: "40px", zIndex: "2" }}
        >
          <div
            className="me-4 p-0 btn btn-sm btn-color-muted text-hover-warning"
            onClick={(e) => {
              onEdit(category);
              e.stopPropagation();
            }}
            title="Edit"
          >
            <KTSVG
              path="/media/icons/duotune/art/art005.svg"
              className="svg-icon-2"
            />
          </div>

          <div
            className="btn btn-sm btn-color-muted text-hover-danger me-2 p-0"
            onClick={(e: any) => onDelete(e, category.id)}
            title="Delete"
          >
            <KTSVG
              path="/media/icons/duotune/general/gen027.svg"
              className="svg-icon-3"
            />
          </div>
        </div>
      </div>
    </>
  );
}

const mapStateToProps = (state: any) => {
  return {
    loadingBusinessCat: state.getBusinessCatReducer.loading,
    businessCat: state.getBusinessCatReducer.businessCat,
    errBusinessCat: state.getBusinessCatReducer.error,

    addCatLoading: state.addBusinessCatReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBusinessCat: (callback: any) => dispatch(getBusinessCatAction(callback)),
    addBusinessCat: (data: any, callback: Function) =>
      dispatch(addBusinessCatAction(data, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(EditCategory);
