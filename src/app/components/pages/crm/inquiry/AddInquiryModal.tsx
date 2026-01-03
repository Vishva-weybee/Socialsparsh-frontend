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

// Validation Schema
const inquirySchema = Yup.object().shape({
  firstName: Yup.string().required("First Name is Required"),
  lastName: Yup.string().required("Last Name is Required"),
  phoneNumber: Yup.string().required("Phone Number is Required"),
  email: Yup.string().email("Invalid email").required("Email is Required"),
  companyName: Yup.string(),
  productService: Yup.string(),
  description: Yup.string(),
});

// Props Definition
interface Props {
  show: boolean;
  handleClose: () => void;
  onSuccess: () => void;
  id?: number | null; // Passed when Editing or Viewing
  mode: "add" | "edit" | "view"; // Determines UI state
}

const AddInquiryModal = ({ show, handleClose, onSuccess, id, mode }: Props) => {
  const { currentUser } = useAuth();

  // Local state for Formik initial values
  const [initialValues, setInitialValues] = useState({
    id: 0,
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    companyName: "",
    productService: "",
    description: "",
    status: 1, // Default: Unsolved
  });

  // 1. Fetch Product Categories for the dropdown
  const { data: categoryData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["user-categories", currentUser?.id],
    queryFn: () => fetchUserCategories(String(currentUser?.id || "")),
    enabled: show, // Only fetch when modal opens
  });

  // 2. Fetch Single Inquiry data for Edit/View mode
  // const { isFetching: isDataFetching } = useQuery({
  //   queryKey: ["inquiry-detail", id],
  //   queryFn: async () => {
  //     const res = getInquiryById(Number(id));
  //     if (res.success) {
  //       setInitialValues(res.data);
  //     }
  //     return res;
  //   },
  //   enabled: show && !!id && (mode === "edit" || mode === "view"),
  // });
  // 2. Fetch Single Inquiry data for Edit/View mode
  const { data: inquiryDetail, isFetching: isDataFetching } = useQuery({
    queryKey: ["inquiry-detail", id],
    queryFn: () => getInquiryById(Number(id)),
    enabled: show && !!id && (mode === "edit" || mode === "view"),
  });

  // Sync the data to Formik's initial values using useEffect
  useEffect(() => {
    if (inquiryDetail?.success) {
      setInitialValues(inquiryDetail.data);
    }
  }, [inquiryDetail]);

  // 3. Flatten products for the dropdown
  const productOptions = useMemo(() => {
    if (!categoryData?.data) return [];
    return categoryData.data.flatMap(
      (category: Category) =>
        category.products?.map((product: Product) => ({
          id: product.id,
          name: product.productName,
        })) || []
    );
  }, [categoryData]);

  // Logic Helpers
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

            try {
              // Switch between POST (Create) and PUT (Update)
              const res =
                mode === "edit"
                  ? await axios.put(UPDATE_INQUIRY, values)
                  : await axios.post(CREATE_INQUIRY, values);

              if (res.data.success) {
                showToastMessageSuccess(res.data.message);
                onSuccess();
                handleClose();
              }
            } catch (error: any) {
              if (error.response?.status === 422) {
                showToastMessageFailure(error.response.data.message);
              } else {
                showToastMessageFailure(
                  error.response?.data?.message || "Something went wrong"
                );
              }
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <Modal.Body>
                <div className="row">
                  {/* First Name */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">
                      First Name
                    </label>
                    <Field
                      name="firstName"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      placeholder="Enter first name"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="firstName" />
                    </div>
                  </div>

                  {/* Last Name */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">
                      Last Name
                    </label>
                    <Field
                      name="lastName"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      placeholder="Enter last name"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="lastName" />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">
                      Phone Number
                    </label>
                    <Field
                      name="phoneNumber"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      placeholder="Enter phone number"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="phoneNumber" />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold required">Email</label>
                    <Field
                      name="email"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      placeholder="john@example.com"
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="email" />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold">Company Name</label>
                    <Field
                      name="companyName"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      placeholder="Acme Inc."
                    />
                  </div>

                  {/* Product/Service Dropdown */}
                  <div className="col-md-6 mb-5">
                    <label className="form-label fw-bold">
                      Product/Service
                    </label>
                    <Field
                      as="select"
                      name="productService"
                      disabled={isReadOnly || categoriesLoading}
                      className="form-select form-select-solid"
                    >
                      <option value="">
                        {categoriesLoading
                          ? "Loading products..."
                          : "Select Product/Service"}
                      </option>
                      {productOptions.map((product: any) => (
                        <option key={product.id} value={product.name}>
                          {product.name}
                        </option>
                      ))}
                    </Field>
                  </div>

                  {/* Status Dropdown (Visible only in Edit/View) */}
                  {(mode === "edit" || mode === "view") && (
                    <div className="col-md-12 mb-5">
                      <label className="form-label fw-bold">
                        Inquiry Status
                      </label>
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

                  {/* Description */}
                  <div className="col-md-12 mb-5">
                    <label className="form-label fw-bold">Description</label>
                    <Field
                      as="textarea"
                      name="description"
                      disabled={isReadOnly}
                      className="form-control form-control-solid"
                      rows={4}
                      placeholder="Enter specific requirements or notes..."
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
                    {isSubmitting
                      ? PLEASE_WAIT
                      : mode === "add"
                      ? "Save Inquiry"
                      : "Update Changes"}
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
