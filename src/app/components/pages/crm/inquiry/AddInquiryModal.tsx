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
  fetchAllContacts,
  Category,
  Product,
  extractAIData,
} from "../core/_requests";
import { useAuth } from "../../../../components/auth";
import AddContact from "../../whatsapp/contact/AddContact";

const inquirySchema = Yup.object().shape({
  contactId: Yup.number().required("Selecting a contact is required"),
  email: Yup.string().email("Invalid email").required("Email is Required"),
  productService: Yup.array().min(1, "Select at least one product"),
});

const AddInquiryModal = ({ show, handleClose, onSuccess, id, mode }: any) => {
  const { currentUser } = useAuth();

  // --- ALL HOOKS MUST STAY HERE (TOP LEVEL) ---
  const [showContactModal, setShowContactModal] = useState(false);
  const [showAIView, setShowAIView] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiOutput, setAiOutput] = useState<any>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiExtractedPhone, setAiExtractedPhone] = useState("");

  const defaultValues = {
    id: 0,
    contactId: "",
    email: "",
    companyName: "",
    productService: [] as any[],
    description: "",
    status: 1,
  };

  const [initialValues, setInitialValues] = useState(defaultValues);

  const {
    data: contactData,
    isLoading: contactsLoading,
    refetch: refetchContacts,
  } = useQuery({
    queryKey: ["all-contacts"],
    queryFn: fetchAllContacts,
    enabled: show,
  });

  const { data: categoryData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["user-categories", currentUser?.id],
    queryFn: () => fetchUserCategories(String(currentUser?.id || "")),
    enabled: show,
  });

  const { data: inquiryDetail, isFetching: isDataFetching } = useQuery({
    queryKey: ["inquiry-detail", id],
    queryFn: () => getInquiryById(Number(id)),
    enabled: show && !!id && (mode === "edit" || mode === "view"),
  });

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

  const contactOptions = useMemo(
    () =>
      contactData?.data?.map((c: any) => ({
        value: c.id,
        label: `${c.firstName} ${c.lastName} (${c.phoneNumber})`,
        phone: c.phoneNumber,
        email: c.email,
      })) || [],
    [contactData]
  );

  useEffect(() => {
    if (mode === "add") {
      setInitialValues(defaultValues);
    } else if (inquiryDetail?.success) {
      const d = inquiryDetail.data;
      setInitialValues({
        ...d,
        email: d.email || "",
        description: d.description || "",
        companyName: d.companyName || "",
        productService: d.productService
          ? d.productService
              .split(", ")
              .map((v: any) => ({ label: v, value: v }))
          : [],
      });
    }
  }, [inquiryDetail, mode]);

  // --- LOGIC FUNCTIONS ---
  // const handleAiExtract = async () => {
  //   if (!aiInput) return showToastMessageFailure("Please paste content first");
  //   setIsAiLoading(true);
  //   try {
  //     const res = await axios.post(
  //       `${import.meta.env.VITE_REACT_APP_BASE_URL}/CRM/Inquiry/AI-Extract`,
  //       JSON.stringify(aiInput),
  //       { headers: { "Content-Type": "application/json" } }
  //     );
  //     if (res.data.success) {
  //       setAiOutput(res.data.data);
  //       showToastMessageSuccess("Information extracted!");
  //     }
  //   } catch (error) {
  //     showToastMessageFailure("AI extraction failed.");
  //   } finally {
  //     setIsAiLoading(false);
  //   }
  // };
  // Inside handleAiExtract function
  const handleAiExtract = async () => {
    if (!aiInput) return showToastMessageFailure("Please paste content first");
    setIsAiLoading(true);
    try {
      // Use the helper from _requests.ts
      const res = await extractAIData(aiInput);

      if (res.success) {
        setAiOutput(res.data);
        showToastMessageSuccess("Information extracted!");
      }
    } catch (error) {
      showToastMessageFailure("AI extraction failed.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // const applyAiData = (setFieldValue: any) => {
  //   if (!aiOutput) return;

  //   // 1. Apply Phone Number & Attempt Auto-selection of Contact
  //   if (aiOutput.phoneNumber) {
  //     // Set the raw phone number field (if you have one)
  //     setFieldValue("phoneNumber", aiOutput.phoneNumber);

  //     // INTELLIGENT MATCHING:
  //     // Look through your existing contactOptions to see if this phone exists
  //     const matchedContact = contactOptions.find(
  //       (c: any) =>
  //         c.phone === aiOutput.phoneNumber ||
  //         c.phone
  //           ?.replace(/\D/g, "")
  //           .includes(aiOutput.phoneNumber.replace(/\D/g, ""))
  //     );

  //     if (matchedContact) {
  //       setFieldValue("contactId", matchedContact.value);
  //       // If contact found, also auto-fill email from that contact
  //       if (matchedContact.email) {
  //         setFieldValue("email", matchedContact.email);
  //       }
  //       showToastMessageSuccess(
  //         `Matched with contact: ${matchedContact.label}`
  //       );
  //     }
  //   }

  //   // 2. Apply Products (Convert AI string array to React-Select objects)
  //   if (aiOutput.products && aiOutput.products.length > 0) {
  //     // We match strings like "Wood" to the object { label: "Wood", value: "Wood" }
  //     const selectedProducts = productOptions.filter((opt: any) =>
  //       aiOutput.products.includes(opt.value)
  //     );
  //     setFieldValue("productService", selectedProducts);
  //   }

  //   // 3. Apply Summary to Description
  //   if (aiOutput.summary) {
  //     setFieldValue("description", aiOutput.summary);
  //   }

  //   // Close the AI modal
  //   setShowAIView(false);
  // };

  const applyAiData = (setFieldValue: any) => {
    if (!aiOutput) return;

    let isContactFound = false;

    // 1. Try to Match Phone Number
    if (aiOutput.phoneNumber) {
      // Clean strings (remove spaces/dashes) to ensure a better match
      const cleanAiPhone = aiOutput.phoneNumber.replace(/\D/g, "");

      const matchedContact = contactOptions.find((c: any) => {
        const cleanContactPhone = c.phone?.replace(/\D/g, "") || "";
        return (
          cleanContactPhone === cleanAiPhone ||
          cleanContactPhone.includes(cleanAiPhone)
        );
      });

      if (matchedContact) {
        setFieldValue("contactId", matchedContact.value);
        if (matchedContact.email) setFieldValue("email", matchedContact.email);
        isContactFound = true;
      } else {
        setAiExtractedPhone(aiOutput.phoneNumber);
        // IF NOT FOUND: Show the message you requested
        showToastMessageFailure(
          `Contact (${aiOutput.phoneNumber}) not found. Please add this contact manually using the '+' button.`
        );
        isContactFound = false;
      }
    }

    // 2. Apply Products (Always apply even if contact is missing)
    if (aiOutput.products && aiOutput.products.length > 0) {
      const selected = productOptions.filter((opt: any) =>
        aiOutput.products.includes(opt.value)
      );
      setFieldValue("productService", selected);
    }

    // 3. Apply Summary (Always apply)
    if (aiOutput.summary) {
      setFieldValue("description", aiOutput.summary);
    }

    // 4. Close the AI Modal
    setShowAIView(false);
  };

  const isReadOnly = mode === "view";

  // --- UI RENDER ---
  return (
    <>
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {mode === "add" ? "New Inquiry" : "Edit Inquiry"}
          </Modal.Title>
        </Modal.Header>

        {isDataFetching ? (
          <div className="text-center p-20">
            <span className="spinner-border text-primary"></span>
          </div>
        ) : (
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={inquirySchema}
            onSubmit={async (values) => {
              const payload = {
                ...values,
                // productService: values.productService
                //   .map((x: any) => x.value)
                //   .join(", "),
                productService: Array.isArray(values.productService)
                  ? values.productService.map((x: any) => x.value).join(", ")
                  : values.productService,
              };
              const res =
                mode === "edit"
                  ? await axios.put(UPDATE_INQUIRY, payload)
                  : await axios.post(CREATE_INQUIRY, payload);
              if (res.data.success) {
                showToastMessageSuccess(res.data.message);
                onSuccess();
                handleClose();
              }
            }}
          >
            {({ setFieldValue, values, isSubmitting }) => {
              const selectedContact = contactOptions.find(
                (opt: any) => opt.value === values.contactId
              );

              return (
                <Form>
                  <Modal.Body>
                    <div className="row">
                      <div className="col-md-10 mb-5">
                        <label className="form-label fw-bold required">
                          Select Contact
                        </label>
                        <Select
                          options={contactOptions}
                          value={selectedContact}
                          onChange={(opt: any) => {
                            setFieldValue("contactId", opt?.value);
                            setFieldValue("email", opt?.email || "");
                          }}
                          placeholder="Search contact..."
                        />
                      </div>
                      <div className="col-md-2 mb-5 d-flex align-items-end">
                        <button
                          type="button"
                          className="btn btn-icon btn-light-primary w-100"
                          onClick={() => setShowContactModal(true)}
                        >
                          <i className="fa-solid fa-plus fs-2"></i>
                        </button>
                      </div>

                      <div className="col-md-12 mb-5">
                        <label className="form-label fw-bold required">
                          Email Address
                        </label>
                        <Field
                          name="email"
                          className="form-control form-control-solid"
                        />
                      </div>

                      <div className="col-md-6 mb-5">
                        <label className="form-label fw-bold required">
                          Product/Service
                        </label>
                        <Select
                          isMulti
                          options={productOptions}
                          value={values.productService}
                          onChange={(v) => setFieldValue("productService", v)}
                        />
                      </div>

                      <div className="col-md-12 mb-5">
                        <label className="form-label fw-bold">
                          Description
                        </label>
                        <div className="position-relative">
                          <Field
                            as="textarea"
                            name="description"
                            className="form-control form-control-solid"
                            rows={4}
                          />
                          <button
                            type="button"
                            className="btn btn-icon btn-circle position-absolute bottom-0 end-0 m-3"
                            style={{
                              background:
                                "linear-gradient(45deg, #FF6B95, #6E72FF)",
                              zIndex: 10,
                            }}
                            onClick={() => setShowAIView(true)}
                          >
                            <img
                              src="/media/others/ai.svg"
                              className="w-20px h-20px"
                              alt="AI"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Modal.Body>
                  <Modal.Footer>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? PLEASE_WAIT : "Save Inquiry"}
                    </button>
                  </Modal.Footer>

                  {/* AI MODAL stays inside Form context to access setFieldValue easily */}
                  <Modal
                    show={showAIView}
                    onHide={() => setShowAIView(false)}
                    size="lg"
                    centered
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>AI Assistant</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="bg-light">
                      <div className="row">
                        <div className="col-md-6">
                          <textarea
                            className="form-control h-300px"
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            placeholder="Paste email content..."
                          />
                        </div>
                        <div className="col-md-6">
                          <div className="card h-300px p-5 bg-white border border-dashed border-primary overflow-auto">
                            {isAiLoading ? (
                              <div className="text-center mt-20">
                                <span className="spinner-border"></span>
                              </div>
                            ) : aiOutput ? (
                              <div>
                                <p>
                                  <strong>Phone number Found:</strong>{" "}
                                  {aiOutput.phoneNumber || "Not found"}
                                </p>
                                <p>
                                  <strong>Products Found:</strong>{" "}
                                  {/* {aiOutput.products?.join(", ")} */}
                                  {aiOutput.products?.length > 0
                                    ? aiOutput.products.join(", ")
                                    : "None matched"}
                                </p>
                                <p>
                                  <strong>Summary:</strong>{" "}
                                  {aiOutput.summary || "No summary available"}
                                </p>
                              </div>
                            ) : (
                              <div className="text-muted text-center mt-20">
                                Extracting info...
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </Modal.Body>
                    <Modal.Footer>
                      <button
                        type="button"
                        className="btn btn-info"
                        onClick={handleAiExtract}
                        disabled={isAiLoading}
                      >
                        Extract Info ✨
                      </button>
                      {aiOutput && (
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => applyAiData(setFieldValue)}
                        >
                          Apply to Form
                        </button>
                      )}
                    </Modal.Footer>
                  </Modal>
                </Form>
              );
            }}
          </Formik>
        )}
      </Modal>

      {/* {showContactModal && (
        <Modal
          show={showContactModal}
          onHide={() => setShowContactModal(false)}
          size="lg"
          centered
        >
          <Modal.Body>
            <AddContact
              onSuccess={() => {
                refetchContacts();
                setShowContactModal(false);
              }}
            />
          </Modal.Body>
        </Modal>
      )} */}
      {/* Nested Add Contact Modal */}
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
              // Pass the number found by AI so the user doesn't have to type it again
              initialPhoneNumber={aiExtractedPhone}
              onSuccess={() => {
                refetchContacts();
                setShowContactModal(false);
                setAiExtractedPhone(""); // Clear it after use
              }}
            />
          </Modal.Body>
        </Modal>
      )}
    </>
  );
};

export default AddInquiryModal;
