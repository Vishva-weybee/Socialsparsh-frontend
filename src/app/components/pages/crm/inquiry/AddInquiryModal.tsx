import React, { useState, useEffect, useMemo } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import {
  showToastMessageFailure,
  showToastMessageSuccess,
} from "@src/app/helpers/helperFunction";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import {
  CREATE_INQUIRY,
  UPDATE_INQUIRY,
  fetchUserCategories,
  getInquiryById,
  Category,
  Product,
} from "../core/_requests";
import { useAuth } from "../../../../components/auth";
import { useQuery } from "@tanstack/react-query";
import Select from "react-select";

// Validation Schema
const inquirySchema = Yup.object().shape({
  firstName: Yup.string().required("First Name is Required"),
  lastName: Yup.string().required("Last Name is Required"),
  phoneNumber: Yup.string().required("Phone Number is Required"),
  email: Yup.string().email("Invalid email").required("Email is Required"),
  companyName: Yup.string(),
  productService: Yup.mixed(), // Changed to mixed to handle array from react-select
  description: Yup.string(),
});

interface Props {
  show: boolean;
  handleClose: () => void;
  onSuccess: () => void;
  id?: number | null;
  mode: "add" | "edit" | "view";
}

const AddInquiryModal = ({ show, handleClose, onSuccess, id, mode }: Props) => {
  const { currentUser } = useAuth();

  const defaultValues = {
    id: 0,
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    companyName: "",
    productService: [] as any[], // Start as array for multi-select
    description: "",
    status: 1,
  };

  const [initialValues, setInitialValues] = useState(defaultValues);

  // 1. Fetch Product Categories
  const { data: categoryData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["user-categories", currentUser?.id],
    queryFn: () => fetchUserCategories(String(currentUser?.id || "")),
    enabled: show,
  });

  // 2. Fetch Single Inquiry data
  const { data: inquiryDetail, isFetching: isDataFetching } = useQuery({
    queryKey: ["inquiry-detail", id],
    queryFn: () => getInquiryById(Number(id)),
    enabled: show && !!id && (mode === "edit" || mode === "view"),
  });

  // 3. Sync and Transform Data
  useEffect(() => {
    if (mode === "add") {
      setInitialValues(defaultValues);
    } else if (inquiryDetail?.success) {
      const data = inquiryDetail.data;
      setInitialValues({
        ...data,
        // Convert string "A, B" from DB to [{label: 'A', value: 'A'}] for UI
        productService: data.productService
          ? data.productService
              .split(", ")
              .map((val: string) => ({ label: val, value: val }))
          : [],
      });
    }
  }, [inquiryDetail, mode]);

  // 4. Prepare dropdown options
  const productOptions = useMemo(() => {
    if (!categoryData?.data) return [];
    return categoryData.data.flatMap(
      (category: Category) =>
        category.products?.map((product: Product) => ({
          label: product.productName,
          value: product.productName,
        })) || []
    );
  }, [categoryData]);

  const isReadOnly = mode === "view";
  const modalTitle =
    mode === "add"
      ? "Add New Inquiry"
      : mode === "edit"
      ? "Edit Inquiry"
      : "View Inquiry Details";

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{modalTitle}</Modal.Title>
      </Modal.Header>

      {isDataFetching ? (
        <div className="text-center p-20">
          <span className="spinner-border text-primary"></span>
        </div>
      ) : (
        <Formik
          enableReinitialize={true}
          initialValues={initialValues}
          validationSchema={inquirySchema}
          onSubmit={async (values, { setSubmitting }) => {
            if (isReadOnly) return;

            // TRANSFORM: Convert array of objects back to a comma-separated string for Backend
            const payload = {
              ...values,
              productService: Array.isArray(values.productService)
                ? values.productService.map((x: any) => x.value).join(", ")
                : values.productService,
            };

            try {
              const res =
                mode === "edit"
                  ? await axios.put(UPDATE_INQUIRY, payload)
                  : await axios.post(CREATE_INQUIRY, payload);

              if (res.data.success) {
                showToastMessageSuccess(res.data.message);
                onSuccess();
                handleClose();
              }
            } catch (error: any) {
              const errorMessage =
                error.response?.data?.message || "Something went wrong";
              showToastMessageFailure(errorMessage);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, setFieldValue, values, touched, errors }) => (
            <Form>
              <Modal.Body>
                <div className="row">
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">
                      First Name
                    </label>
                    <Field
                      name="firstName"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="firstName" />
                    </div>
                  </div>

                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">
                      Last Name
                    </label>
                    <Field
                      name="lastName"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="lastName" />
                    </div>
                  </div>

                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">
                      Phone Number
                    </label>
                    <Field
                      name="phoneNumber"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="phoneNumber" />
                    </div>
                  </div>

                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">Email</label>
                    <Field
                      name="email"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="email" />
                    </div>
                  </div>

                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold">Company Name</label>
                    <Field
                      name="companyName"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                    />
                  </div>

                  {/* Multi-Select Product/Service */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold">
                      Product/Service
                    </label>
                    <Select
                      isMulti
                      name="productService"
                      options={productOptions}
                      isDisabled={isReadOnly || categoriesLoading}
                      className="react-select-styled"
                      classNamePrefix="react-select"
                      value={values.productService}
                      onChange={(val) => setFieldValue("productService", val)}
                      placeholder="Select products..."
                    />
                  </div>

                  {mode !== "add" && (
                    <div className="col-md-12 mb-5">
                      <label className="form-label fw-bold">Status</label>
                      <Field
                        as="select"
                        name="status"
                        disabled={isReadOnly}
                        className="form-select form-select-solid"
                      >
                        <option value={1}>Unsolved</option>
                        <option value={2}>Pending</option>
                        <option value={3}>Solved</option>
                      </Field>
                    </div>
                  )}

                  <div className="col-md-12 mb-5">
                    <label className="form-label fw-bold">Description</label>
                    <Field
                      as="textarea"
                      name="description"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      rows={3}
                    />
                  </div>
                </div>
              </Modal.Body>

              <Modal.Footer>
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={handleClose}
                >
                  {isReadOnly ? "Close" : "Cancel"}
                </button>
                {!isReadOnly && (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? PLEASE_WAIT : "Save Changes"}
                  </button>
                )}
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      )}
    </Modal>
  );
};

export default AddInquiryModal;
