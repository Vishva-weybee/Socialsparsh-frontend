import { KTSVG } from "@src/_metronic/helpers";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import {
  addBusinessCatAction,
  getBusinessCatAction,
} from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Modal } from "react-bootstrap";
import * as Yup from "yup";
import { connect } from "react-redux";
import Select from "react-select";
import { SAVING } from "@src/app/helpers/GlobalConstants";
import { InputImage } from "../../../common/InputImage/InputImage";
import axios from "axios";
import { CMS_USER_IMG } from "@src/app/helpers/config";
import { useRef, useState } from "react";

interface props {
  isCatAdd: boolean;
  setIsCatAdd: Function;
  getBusinessCat: Function;
  addBusinessCat: Function;
  addCatLoading: boolean;
  businessCat: any;
  disable?:any
}

interface formObject {
  [key: string]: any;
}

const AddCategory = ({
  isCatAdd,
  setIsCatAdd,
  addBusinessCat,
  getBusinessCat,
  businessCat,
  addCatLoading,
  disable
}: props) => {
  const fileRef = useRef<formObject>();
  const [uploading, setUploading] = useState(false);

  const validateEditCat = Yup.object().shape({
    categoryName: Yup.string().required("Required"),
  });

  const closeModal = () => {
    if(!addCatLoading){
      setIsCatAdd(false);
    }
  };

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

  return (
    <>
      <div>
        <button
          type="button"
          disabled={disable}
          className="btn btn-light-primary cursor-pointer mt-0"
          onClick={() => {
            setIsCatAdd(true);
          }}
        >
          <KTSVG
            path="/media/icons/duotune/arrows/arr075.svg"
            className="svg-icon-3"
          />
          Add Category
        </button>
      </div>

      <CanvasModal
        cancelFun={closeModal}
        cancelBtn="Close"
        show={isCatAdd}
        onHide={closeModal}
        isButtons={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="modal-title h4">Add Category</div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            enableReinitialize
            initialValues={{
              id: 0,
              categoryName: "",
              products: [],
              isParentCategory: false,
              parentCategoryId: null,
              categoryImage: null,
            }}
            validationSchema={validateEditCat}
            validateOnBlur={false}
            onSubmit={(values, { resetForm }) => {
              addBusinessCat([...businessCat.data, values], () => {
                resetForm();
                setIsCatAdd(false);
                getBusinessCat();
              });
            }}
          >
            {({ errors, touched, submitForm, setFieldValue, values }) => (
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
                      setFieldValue={setFieldValue}
                      refrence={fileRef}
                      disabled={false}
                      isDeletable={values.categoryImage ? true : false}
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
                    {businessCat && (
                      <Select
                        placeholder="Select Parent Category"
                        options={businessCat?.data?.flatMap((cat: any) => {
                          if (
                            cat.products.length == 0 &&
                            cat.parentCategoryId == null
                          ) {
                            return {
                              label: cat.categoryName,
                              value: cat.id,
                            };
                          } else {
                            return [];
                          }
                        })}
                        menuPlacement="auto"
                        onChange={(selected: any) =>
                          setFieldValue("parentCategoryId", selected.value)
                        }
                      />
                    )}
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-end mt-7">
                  <button
                    className="btn btn-primary btn-sm"
                    type="button"
                    onClick={submitForm}
                    disabled={addCatLoading || uploading}
                  >
                    {addCatLoading ? SAVING : "Save"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </CanvasModal>
    </>
  );
};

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

export default connect(mapStateToProps, mapDispatchToProps)(AddCategory);
