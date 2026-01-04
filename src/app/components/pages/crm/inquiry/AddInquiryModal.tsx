// import React, { useState, useEffect, useMemo } from "react";
// import { Modal } from "react-bootstrap";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import {
//   showToastMessageFailure,
//   showToastMessageSuccess,
// } from "@src/app/helpers/helperFunction";
// import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
// import {
//   CREATE_INQUIRY,
//   UPDATE_INQUIRY,
//   fetchUserCategories,
//   getInquiryById,
//   Category,
//   Product,
// } from "../core/_requests";
// import { useAuth } from "../../../../components/auth";
// import { useQuery } from "@tanstack/react-query";
// import Select from "react-select";

// // Validation Schema
// const inquirySchema = Yup.object().shape({
//   firstName: Yup.string().required("First Name is Required"),
//   lastName: Yup.string().required("Last Name is Required"),
//   phoneNumber: Yup.string().required("Phone Number is Required"),
//   email: Yup.string().email("Invalid email").required("Email is Required"),
//   companyName: Yup.string(),
//   productService: Yup.mixed(), // Changed to mixed to handle array from react-select
//   description: Yup.string(),
// });

// interface Props {
//   show: boolean;
//   handleClose: () => void;
//   onSuccess: () => void;
//   id?: number | null;
//   mode: "add" | "edit" | "view";
// }

// const AddInquiryModal = ({ show, handleClose, onSuccess, id, mode }: Props) => {
//   const { currentUser } = useAuth();

//   const defaultValues = {
//     id: 0,
//     firstName: "",
//     lastName: "",
//     phoneNumber: "",
//     email: "",
//     companyName: "",
//     productService: [] as any[], // Start as array for multi-select
//     description: "",
//     status: 1,
//   };

//   const [initialValues, setInitialValues] = useState(defaultValues);

//   // 1. Fetch Product Categories
//   const { data: categoryData, isLoading: categoriesLoading } = useQuery({
//     queryKey: ["user-categories", currentUser?.id],
//     queryFn: () => fetchUserCategories(String(currentUser?.id || "")),
//     enabled: show,
//   });

//   // 2. Fetch Single Inquiry data
//   const { data: inquiryDetail, isFetching: isDataFetching } = useQuery({
//     queryKey: ["inquiry-detail", id],
//     queryFn: () => getInquiryById(Number(id)),
//     enabled: show && !!id && (mode === "edit" || mode === "view"),
//   });

//   // 3. Sync and Transform Data
//   useEffect(() => {
//     if (mode === "add") {
//       setInitialValues(defaultValues);
//     } else if (inquiryDetail?.success) {
//       const data = inquiryDetail.data;
//       setInitialValues({
//         ...data,
//         // Convert string "A, B" from DB to [{label: 'A', value: 'A'}] for UI
//         productService: data.productService
//           ? data.productService
//               .split(", ")
//               .map((val: string) => ({ label: val, value: val }))
//           : [],
//       });
//     }
//   }, [inquiryDetail, mode]);

//   // 4. Prepare dropdown options
//   const productOptions = useMemo(() => {
//     if (!categoryData?.data) return [];
//     return categoryData.data.flatMap(
//       (category: Category) =>
//         category.products?.map((product: Product) => ({
//           label: product.productName,
//           value: product.productName,
//         })) || []
//     );
//   }, [categoryData]);

//   const isReadOnly = mode === "view";
//   const modalTitle =
//     mode === "add"
//       ? "Add New Inquiry"
//       : mode === "edit"
//       ? "Edit Inquiry"
//       : "View Inquiry Details";

//   return (
//     <Modal show={show} onHide={handleClose} centered size="lg">
//       <Modal.Header closeButton>
//         <Modal.Title>{modalTitle}</Modal.Title>
//       </Modal.Header>

//       {isDataFetching ? (
//         <div className="text-center p-20">
//           <span className="spinner-border text-primary"></span>
//         </div>
//       ) : (
//         <Formik
//           enableReinitialize={true}
//           initialValues={initialValues}
//           validationSchema={inquirySchema}
//           onSubmit={async (values, { setSubmitting }) => {
//             if (isReadOnly) return;

//             // TRANSFORM: Convert array of objects back to a comma-separated string for Backend
//             const payload = {
//               ...values,
//               productService: Array.isArray(values.productService)
//                 ? values.productService.map((x: any) => x.value).join(", ")
//                 : values.productService,
//             };

//             try {
//               const res =
//                 mode === "edit"
//                   ? await axios.put(UPDATE_INQUIRY, payload)
//                   : await axios.post(CREATE_INQUIRY, payload);

//               if (res.data.success) {
//                 showToastMessageSuccess(res.data.message);
//                 onSuccess();
//                 handleClose();
//               }
//             } catch (error: any) {
//               const errorMessage =
//                 error.response?.data?.message || "Something went wrong";
//               showToastMessageFailure(errorMessage);
//             } finally {
//               setSubmitting(false);
//             }
//           }}
//         >
//           {({ isSubmitting, setFieldValue, values, touched, errors }) => (
//             <Form>
//               <Modal.Body>
//                 <div className="row">
//                   <div className="col-md-6 mb-5">
//                     <label className="form-label fw-bold required">
//                       First Name
//                     </label>
//                     <Field
//                       name="firstName"
//                       disabled={isReadOnly}
//                       className="form-control form-control-solid"
//                     />
//                     <div className="text-danger mt-2">
//                       <ErrorMessage name="firstName" />
//                     </div>
//                   </div>

//                   <div className="col-md-6 mb-5">
//                     <label className="form-label fw-bold required">
//                       Last Name
//                     </label>
//                     <Field
//                       name="lastName"
//                       disabled={isReadOnly}
//                       className="form-control form-control-solid"
//                     />
//                     <div className="text-danger mt-2">
//                       <ErrorMessage name="lastName" />
//                     </div>
//                   </div>

//                   <div className="col-md-6 mb-5">
//                     <label className="form-label fw-bold required">
//                       Phone Number
//                     </label>
//                     <Field
//                       name="phoneNumber"
//                       disabled={isReadOnly}
//                       className="form-control form-control-solid"
//                     />
//                     <div className="text-danger mt-2">
//                       <ErrorMessage name="phoneNumber" />
//                     </div>
//                   </div>

//                   <div className="col-md-6 mb-5">
//                     <label className="form-label fw-bold required">Email</label>
//                     <Field
//                       name="email"
//                       disabled={isReadOnly}
//                       className="form-control form-control-solid"
//                     />
//                     <div className="text-danger mt-2">
//                       <ErrorMessage name="email" />
//                     </div>
//                   </div>

//                   <div className="col-md-6 mb-5">
//                     <label className="form-label fw-bold">Company Name</label>
//                     <Field
//                       name="companyName"
//                       disabled={isReadOnly}
//                       className="form-control form-control-solid"
//                     />
//                   </div>

//                   {/* Multi-Select Product/Service */}
//                   <div className="col-md-6 mb-5">
//                     <label className="form-label fw-bold">
//                       Product/Service
//                     </label>
//                     <Select
//                       isMulti
//                       name="productService"
//                       options={productOptions}
//                       isDisabled={isReadOnly || categoriesLoading}
//                       className="react-select-styled"
//                       classNamePrefix="react-select"
//                       value={values.productService}
//                       onChange={(val) => setFieldValue("productService", val)}
//                       placeholder="Select products..."
//                     />
//                   </div>

//                   {mode !== "add" && (
//                     <div className="col-md-12 mb-5">
//                       <label className="form-label fw-bold">Status</label>
//                       <Field
//                         as="select"
//                         name="status"
//                         disabled={isReadOnly}
//                         className="form-select form-select-solid"
//                       >
//                         <option value={1}>Unsolved</option>
//                         <option value={2}>Pending</option>
//                         <option value={3}>Solved</option>
//                       </Field>
//                     </div>
//                   )}

//                   <div className="col-md-12 mb-5">
//                     <label className="form-label fw-bold">Description</label>
//                     <Field
//                       as="textarea"
//                       name="description"
//                       disabled={isReadOnly}
//                       className="form-control form-control-solid"
//                       rows={3}
//                     />
//                   </div>
//                 </div>
//               </Modal.Body>

//               <Modal.Footer>
//                 <button
//                   type="button"
//                   className="btn btn-light"
//                   onClick={handleClose}
//                 >
//                   {isReadOnly ? "Close" : "Cancel"}
//                 </button>
//                 {!isReadOnly && (
//                   <button
//                     type="submit"
//                     className="btn btn-primary"
//                     disabled={isSubmitting}
//                   >
//                     {isSubmitting ? PLEASE_WAIT : "Save Changes"}
//                   </button>
//                 )}
//               </Modal.Footer>
//             </Form>
//           )}
//         </Formik>
//       )}
//     </Modal>
//   );
// };

// export default AddInquiryModal;

import React, { useState, useEffect, useMemo } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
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
  fetchAllContacts, // Ensure this exists in your _requests.ts
  Category,
  Product,
} from "../core/_requests";
import { useAuth } from "../../../../components/auth";
import AddContact from "../../whatsapp/contact/AddContact"; // Importing your existing Contact Form

// Validation Schema
// const inquirySchema = Yup.object().shape({
//   contactId: Yup.number().required("Selecting a contact is required"),
//   productService: Yup.array().min(1, "Select at least one product"),
//   description: Yup.string(),
// });

const inquirySchema = Yup.object().shape({
  contactId: Yup.number().required("Selecting a contact is required"),
  // Make email compulsory here
  email: Yup.string().email("Invalid email").required("Email is Required"),
  productService: Yup.array().min(1, "Select at least one product"),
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
  const [showContactModal, setShowContactModal] = useState(false);

  const defaultValues = {
    id: 0,
    contactId: "",
    companyName: "",
    productService: [] as any[],
    description: "",
    status: 1,
  };

  const [initialValues, setInitialValues] = useState(defaultValues);

  // 1. Fetch Master Contacts for searchable dropdown
  const {
    data: contactData,
    isLoading: contactsLoading,
    refetch: refetchContacts,
  } = useQuery({
    queryKey: ["all-contacts"],
    queryFn: fetchAllContacts,
    enabled: show,
  });

  // 2. Fetch Product Categories
  const { data: categoryData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["user-categories", currentUser?.id],
    queryFn: () => fetchUserCategories(String(currentUser?.id || "")),
    enabled: show,
  });

  // 3. Fetch Single Inquiry data for Edit/View mode
  const { data: inquiryDetail, isFetching: isDataFetching } = useQuery({
    queryKey: ["inquiry-detail", id],
    queryFn: () => getInquiryById(Number(id)),
    enabled: show && !!id && (mode === "edit" || mode === "view"),
  });

  // 4. Transform Data for Edit Mode
  useEffect(() => {
    if (mode === "add") {
      setInitialValues(defaultValues);
    } else if (inquiryDetail?.success) {
      const data = inquiryDetail.data;
      setInitialValues({
        ...data,
        contactId: data.contactId,
        productService: data.productService
          ? data.productService
              .split(", ")
              .map((val: string) => ({ label: val, value: val }))
          : [],
      });
    }
  }, [inquiryDetail, mode]);

  // 5. Prepare dropdown options
  const contactOptions = useMemo(() => {
    return (
      contactData?.data?.map((c: any) => ({
        value: c.id,
        label: `${c.firstName} ${c.lastName} (${c.phoneNumber})`,
        phone: c.phoneNumber,
        email: c.email,
      })) || []
    );
  }, [contactData]);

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
      : "Inquiry Details";

  return (
    <>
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

              const payload = {
                ...values,
                productService: values.productService
                  .map((x: any) => x.value)
                  .join(", "),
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
                showToastMessageFailure(
                  error.response?.data?.message || "Something went wrong"
                );
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ isSubmitting, setFieldValue, values }) => {
              const selectedContact = contactOptions.find(
                (opt: any) => opt.value === values.contactId
              );

              return (
                <Form>
                  <Modal.Body>
                    <div className="row">
                      {/* --- CONTACT SELECTION --- */}
                      <div className="col-md-10 mb-5">
                        <label className="form-label fw-bold required">
                          Select Contact
                        </label>
                        <Select
                          placeholder="Search by name or phone..."
                          options={contactOptions}
                          isLoading={contactsLoading}
                          isDisabled={isReadOnly}
                          value={selectedContact}
                          onChange={(opt: any) => {
                            setFieldValue("contactId", opt?.value);
                            setFieldValue("email", opt?.email || "");
                          }}
                          className="react-select-styled"
                          classNamePrefix="react-select"
                        />
                        <div className="text-danger mt-2">
                          <ErrorMessage name="contactId" />
                        </div>
                      </div>

                      <div className="col-md-2 mb-5 d-flex align-items-end">
                        <button
                          type="button"
                          className="btn btn-icon btn-light-primary w-100"
                          disabled={isReadOnly}
                          onClick={() => setShowContactModal(true)}
                        >
                          <i className="fa-solid fa-plus fs-2"></i>
                        </button>
                      </div>

                      {/* READ-ONLY CONTACT INFO BAR */}
                      {selectedContact && (
                        <div className="col-12 mb-5">
                          <div className="notice d-flex bg-light-info rounded border-info border border-dashed p-4">
                            <div className="d-flex flex-stack flex-grow-1">
                              <div className="fw-semibold">
                                <div className="fs-6 text-gray-700">
                                  <strong>Phone:</strong>{" "}
                                  {selectedContact.phone} |{" "}
                                  <strong>Email:</strong>{" "}
                                  {selectedContact.email || "N/A"}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* --- EMAIL FIELD (COMPULSORY) --- */}
                      <div className="col-md-12 mb-5">
                        <label className="form-label fw-bold required">
                          Email Address
                        </label>
                        <Field
                          name="email"
                          type="email"
                          disabled={isReadOnly}
                          className="form-control form-control-solid"
                          placeholder="Enter email if not available in contact"
                        />
                        <div className="text-danger mt-2">
                          <ErrorMessage name="email" />
                        </div>
                      </div>

                      {/* --- INQUIRY DETAILS --- */}
                      <div className="col-md-6 mb-5">
                        <label className="form-label fw-bold">
                          Company Name
                        </label>
                        <Field
                          name="companyName"
                          disabled={isReadOnly}
                          className="form-control form-control-solid"
                          placeholder="Acme Inc."
                        />
                      </div>

                      <div className="col-md-6 mb-5">
                        <label className="form-label fw-bold required">
                          Product/Service
                        </label>
                        <Select
                          isMulti
                          name="productService"
                          options={productOptions}
                          isLoading={categoriesLoading}
                          isDisabled={isReadOnly}
                          value={values.productService}
                          onChange={(val) =>
                            setFieldValue("productService", val)
                          }
                          placeholder="Select multiple..."
                          className="react-select-styled"
                          classNamePrefix="react-select"
                        />
                        <div className="text-danger mt-2">
                          <ErrorMessage name="productService" />
                        </div>
                      </div>

                      {mode !== "add" && (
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

                      <div className="col-md-12 mb-5">
                        <label className="form-label fw-bold">
                          Description
                        </label>
                        <Field
                          as="textarea"
                          name="description"
                          disabled={isReadOnly}
                          className="form-control form-control-solid"
                          rows={3}
                          placeholder="Enter notes..."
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
                        {isSubmitting ? PLEASE_WAIT : "Save Inquiry"}
                      </button>
                    )}
                  </Modal.Footer>
                </Form>
              );
            }}
          </Formik>
        )}
      </Modal>

      {/* --- NESTED MODAL FOR ADDING CONTACT --- */}
      {/* {showContactModal && (
        <Modal
          show={showContactModal}
          onHide={() => setShowContactModal(false)}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Add New Master Contact</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <AddContact
              onSuccess={() => {
                refetchContacts(); // Refresh searchable list
                setShowContactModal(false);
                showToastMessageSuccess("Contact added to Master List");
              }}
            />
          </Modal.Body>
        </Modal>
      )} */}
      {/* --- NESTED MODAL FOR ADDING CONTACT --- */}
      {showContactModal && (
        <Modal
          show={showContactModal}
          onHide={() => setShowContactModal(false)}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Add New Master Contact</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <AddContact
              onSuccess={() => {
                // This refreshes the 'all-contacts' query in the background
                refetchContacts();
                setShowContactModal(false);
                showToastMessageSuccess("Contact added to Master List");
              }}
            />
          </Modal.Body>
        </Modal>
      )}
    </>
  );
};

export default AddInquiryModal;
