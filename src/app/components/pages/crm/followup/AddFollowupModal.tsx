// import React, { useMemo } from "react";
// import { Modal } from "react-bootstrap";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import Select from "react-select";
// import { useQuery } from "@tanstack/react-query";
// import { fetchInquiryList, createFollowup } from "../core/_requests";
// import {
//   showToastMessageFailure,
//   showToastMessageSuccess,
// } from "@src/app/helpers/helperFunction";
// import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
// import axios from "axios";

// // const followupSchema = Yup.object().shape({
// //   inquiryId: Yup.number().required("Selecting an Inquiry is required"),
// //   followupDate: Yup.date().required("Follow up date is required"),
// // });

// const followupSchema = Yup.object().shape({
//   inquiryId: Yup.number().required("Required"),
//   followupDate: Yup.date().required("Required"),
//   // Validation for Next fields only if in 'take' mode
//   nextFollowupDate: Yup.date().when("mode", {
//     is: "take",
//     then: (schema) => schema.required("Next date is required"),
//   }),
// });

// const AddFollowupModal = ({ show, handleClose, onSuccess }: any) => {
//   // Fetch Inquiries for the dropdown
//   const { data: inquiryData, isLoading: inqLoading } = useQuery({
//     queryKey: ["inquiry-list-dropdown"],
//     queryFn: () => fetchInquiryList({ PageNumber: 1, PageSize: 100 }),
//     enabled: show,
//   });

//   const inquiryOptions = useMemo(
//     () =>
//       inquiryData?.data?.records?.map((i: any) => ({
//         value: i.id,
//         label: `${i.firstName} ${i.lastName} (${i.productService})`,
//         phone: i.phoneNumber,
//         email: i.email,
//       })) || [],
//     [inquiryData]
//   );

//   const isTakeMode = mode === "take";
//   const isReadOnly = mode === "view";

//   return (
//     <Modal show={show} onHide={handleClose} centered size="lg">
//       <Modal.Header closeButton>
//         <Modal.Title>
//           {isTakeMode ? "Take Follow-up" : "Follow-up Details"}
//         </Modal.Title>
//       </Modal.Header>
//       {/* <Formik
//         initialValues={{
//           inquiryId: "",
//           followupDate: "",
//           followupNote: "",
//           status: 1,
//         }}
//         validationSchema={followupSchema}
//         onSubmit={async (values, { setSubmitting }) => {
//           try {
//             const res = await createFollowup(values);
//             if (res.success) {
//               showToastMessageSuccess(res.message);
//               onSuccess();
//               handleClose();
//             }
//           } catch (error) {
//             showToastMessageFailure("Failed to schedule follow up");
//           } finally {
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({ values, setFieldValue, isSubmitting }) => {
//           const selected = inquiryOptions.find(
//             (o: any) => o.value === values.inquiryId
//           );
//           return (
//             <Form>
//               <Modal.Body>
//                 <div className="row">
//                   <div className="col-12 mb-5">
//                     <label className="form-label fw-bold required">
//                       Select Inquiry
//                     </label>
//                     <Select
//                       options={inquiryOptions}
//                       isLoading={inqLoading}
//                       placeholder="Search inquiry by name..."
//                       onChange={(opt: any) =>
//                         setFieldValue("inquiryId", opt.value)
//                       }
//                     />
//                   </div>

//                   {selected && (
//                     <div className="col-12 mb-5">
//                       <div className="notice d-flex bg-light-primary rounded border-primary border border-dashed p-4">
//                         📱 {selected.phone} | 📧 {selected.email || "No Email"}
//                       </div>
//                     </div>
//                   )}

//                   <div className="col-md-12 mb-5">
//                     <label className="form-label fw-bold required">
//                       Follow up Date
//                     </label>
//                     <Field
//                       type="datetime-local"
//                       name="followupDate"
//                       className="form-control form-control-solid"
//                     />
//                   </div>

//                   <div className="col-12 mb-5">
//                     <label className="form-label fw-bold">
//                       Follow up Notes
//                     </label>
//                     <Field
//                       as="textarea"
//                       name="followupNote"
//                       className="form-control form-control-solid"
//                       rows={3}
//                       placeholder="What was discussed?"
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
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="btn btn-primary"
//                   disabled={isSubmitting}
//                 >
//                   {isSubmitting ? PLEASE_WAIT : "Save Follow Up"}
//                 </button>
//               </Modal.Footer>
//             </Form>
//           );
//         }}
//       </Formik> */}
//       <Formik
//         enableReinitialize
//         initialValues={{
//           ...initialValues,
//           nextFollowupDate: "",
//           nextFollowupNote: "",
//         }}
//         onSubmit={async (values) => {
//           // If Take Mode, we might want to create a NEW row or update the current one
//           const res = await axios.post("/CRM/Followup/Create", values);
//           // ... handle response
//         }}
//       >
//         {({ values, setFieldValue }) => (
//           <Form>
//             <Modal.Body>
//               <div className="row">
//                 {/* 1. Inquiry Select (Disabled in Take mode) */}
//                 <div className="col-12 mb-5">
//                   <label className="form-label fw-bold">Inquiry</label>
//                   <Select
//                     isDisabled={isTakeMode || isReadOnly}
//                     options={inquiryOptions}
//                     value={inquiryOptions.find(
//                       (o) => o.value === values.inquiryId
//                     )}
//                   />
//                 </div>

//                 {/* 2. Original Followup Details (Read-only in Take mode) */}
//                 <div className="col-md-12 mb-5">
//                   <label className="form-label fw-bold">
//                     Original Follow-up Date
//                   </label>
//                   <Field
//                     type="datetime-local"
//                     name="followupDate"
//                     disabled={isTakeMode || isReadOnly}
//                     className="form-control form-control-solid"
//                   />
//                 </div>

//                 {/* --- EXTRA FIELDS FOR TAKE FOLLOW-UP --- */}
//                 {isTakeMode && (
//                   <>
//                     <div className="separator border-gray-300 my-10"></div>
//                     <h4 className="text-primary mb-5">Next Interaction</h4>

//                     <div className="col-md-12 mb-5">
//                       <label className="form-label fw-bold required">
//                         Next Follow-up Date
//                       </label>
//                       <Field
//                         type="datetime-local"
//                         name="nextFollowupDate"
//                         className="form-control form-control-solid border-primary"
//                       />
//                     </div>

//                     <div className="col-12 mb-5">
//                       <label className="form-label fw-bold">
//                         Follow-up Notes / Result
//                       </label>
//                       <Field
//                         as="textarea"
//                         name="nextFollowupNote"
//                         className="form-control form-control-solid border-primary"
//                         rows={3}
//                         placeholder="Enter the result of this call..."
//                       />
//                     </div>
//                   </>
//                 )}
//               </div>
//             </Modal.Body>
//             <Modal.Footer>
//               <button type="submit" className="btn btn-primary">
//                 {isTakeMode ? "Update & Schedule" : "Save"}
//               </button>
//             </Modal.Footer>
//           </Form>
//         )}
//       </Formik>
//     </Modal>
//   );
// };

// export default AddFollowupModal;

import React, { useState, useEffect, useMemo } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Select from "react-select";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import {
  fetchInquiryList,
  createFollowup,
  getFollowupById,
  TAKE_FOLLOWUP,
  UPDATE_FOLLOWUP,
  CREATE_FOLLOWUP,
} from "../core/_requests";
import {
  showToastMessageFailure,
  showToastMessageSuccess,
} from "@src/app/helpers/helperFunction";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import moment from "moment";

// 1. Validation Schema
const followupSchema = Yup.object().shape({
  inquiryId: Yup.number().required("Inquiry is required"),
  followupDate: Yup.date().required("Follow up date is required"),
  // If mode is 'take', require the NEXT interaction details
  nextFollowupDate: Yup.date().when("mode", {
    is: (val: string) => val === "take",
    then: (schema) => schema.required("Next interaction date is required"),
  }),
});

interface Props {
  show: boolean;
  handleClose: () => void;
  onSuccess: () => void;
  id?: number | null;
  mode: "add" | "edit" | "view" | "take";
}

const AddFollowupModal = ({
  show,
  handleClose,
  onSuccess,
  id,
  mode,
}: Props) => {
  // We include firstName and lastName in state so values.firstName works in JSX
  const defaultValues = {
    id: 0,
    inquiryId: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    followupDate: "",
    followupNote: "",
    status: 1,
    nextFollowupDate: "",
    nextFollowupNote: "",
  };

  const [initialValues, setInitialValues] = useState(defaultValues);

  // 1. Fetch Inquiries for the dropdown (Add mode only)
  const { data: inquiryData, isLoading: inqLoading } = useQuery({
    queryKey: ["inquiry-list-dropdown"],
    queryFn: () => fetchInquiryList({ PageNumber: 1, PageSize: 100 }),
    enabled: show && mode === "add",
  });

  // 2. Fetch Single Followup details for Edit/View/Take
  const { data: followupDetail, isFetching: isDataLoading } = useQuery({
    queryKey: ["followup-detail", id],
    queryFn: () => getFollowupById(Number(id)),
    enabled: show && !!id && mode !== "add",
  });

  // 3. Sync API data with Formik values
  useEffect(() => {
    if (mode === "add") {
      setInitialValues(defaultValues);
    } else if (followupDetail?.success) {
      const d = followupDetail.data;
      setInitialValues({
        ...defaultValues, // Reset all fields first
        ...d, // Apply backend data (includes firstName/lastName)
        // Format date for HTML datetime-local input
        followupDate: moment(d.followupDate).format("YYYY-MM-DDTHH:mm"),
        // nextFollowupDate: "",
        // nextFollowupNote: "",
        id: d.id,
        inquiryId: d.inquiryId,
      });
    }
  }, [followupDetail, mode]);

  const inquiryOptions = useMemo(
    () =>
      inquiryData?.data?.records?.map((i: any) => ({
        value: i.id,
        label: `${i.firstName} ${i.lastName} (${i.productService})`,
      })) || [],
    [inquiryData]
  );

  const isTakeMode = mode === "take";
  const isReadOnly = mode === "view";
  const modalTitle = isTakeMode
    ? "Take Follow-up"
    : mode.toUpperCase() + " Follow-up";

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{modalTitle}</Modal.Title>
      </Modal.Header>

      {isDataLoading ? (
        <div className="text-center p-20">
          <span className="spinner-border text-primary"></span>
        </div>
      ) : (
        <Formik
          enableReinitialize={true}
          initialValues={initialValues}
          validationSchema={followupSchema}
          //   onSubmit={async (values, { setSubmitting }) => {
          //     try {
          //       let res;
          //       if (isTakeMode) {
          //         // SPECIAL: Use TAKE_FOLLOWUP for 'take' mode
          //         res = await axios.post(TAKE_FOLLOWUP, {
          //           id: values.id,
          //           nextFollowupDate: values.nextFollowupDate,
          //           nextFollowupNote: values.nextFollowupNote,
          //         });
          //       } else if (mode === "edit") {
          //         res = await axios.put(UPDATE_FOLLOWUP, values);
          //       } else {
          //         res = await axios.post(createFollowup, values);
          //       }

          //       if (res.data.success || res.success) {
          //         showToastMessageSuccess(res.data.message || res.message);
          //         onSuccess();
          //         handleClose();
          //       }
          //     } catch (error: any) {
          //       showToastMessageFailure(
          //         error.response?.data?.message || "Operation failed"
          //       );
          //     } finally {
          //       setSubmitting(false);
          //     }
          //   }}
          // Inside AddFollowupModal...

          onSubmit={async (values, { setSubmitting }) => {
            try {
              let res;
              if (mode === "take") {
                // Logic for taking/closing a followup and scheduling a next one
                res = await axios.post(TAKE_FOLLOWUP, {
                  id: values.id,
                  nextFollowupDate: values.nextFollowupDate,
                  nextFollowupNote: values.nextFollowupNote,
                });
              } else if (mode === "edit") {
                // Standard update for current record
                res = await axios.put(UPDATE_FOLLOWUP, values);
              } else {
                // Creating a brand new followup
                // FIXED: Use the Constant URL string 'CREATE_FOLLOWUP', not the helper function
                res = await axios.post(CREATE_FOLLOWUP, values);
              }

              // Now res.data.success works for all three because they are all raw axios calls
              if (res.data.success) {
                showToastMessageSuccess(res.data.message);
                onSuccess();
                handleClose();
              }
            } catch (error: any) {
              showToastMessageFailure(
                error.response?.data?.message || "Operation failed"
              );
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, values, setFieldValue }) => (
            <Form>
              <Modal.Body>
                <div className="row">
                  {/* Linked Inquiry - Disabled in Edit/View/Take */}
                  <div className="col-12 mb-5">
                    <label className="form-label fw-bold required">
                      Linked Inquiry
                    </label>
                    <Select
                      options={inquiryOptions}
                      isDisabled={mode !== "add" || isReadOnly}
                      placeholder="Search inquiry..."
                      value={
                        mode === "add"
                          ? inquiryOptions.find(
                              (o: any) => o.value === values.inquiryId
                            )
                          : {
                              label: `${values.firstName} ${values.lastName}`,
                              value: values.inquiryId,
                            }
                      }
                      onChange={(opt: any) =>
                        setFieldValue("inquiryId", opt.value)
                      }
                    />
                    <div className="text-danger mt-2">
                      <ErrorMessage name="inquiryId" />
                    </div>
                  </div>

                  {/* Original Date and Notes */}
                  <div className="col-md-12 mb-5">
                    <label className="form-label fw-bold">Follow-up Date</label>
                    <Field
                      type="datetime-local"
                      name="followupDate"
                      disabled={isTakeMode || isReadOnly}
                      className="form-control form-control-solid"
                    />
                  </div>

                  <div className="col-12 mb-5">
                    <label className="form-label fw-bold">Notes</label>
                    <Field
                      as="textarea"
                      name="followupNote"
                      disabled={isTakeMode || isReadOnly}
                      className="form-control form-control-solid"
                      rows={2}
                    />
                  </div>

                  {/* --- TAKE FOLLOW-UP SECTION (Visible only in 'take' mode) --- */}
                  {isTakeMode && (
                    <div className="bg-light-primary p-7 rounded border border-primary border-dashed mt-5">
                      <h4 className="text-primary mb-5">
                        <i className="fa-solid fa-calendar-check text-primary me-2"></i>
                        Record Result & Schedule Next
                      </h4>

                      <div className="mb-5">
                        <label className="form-label fw-bold required">
                          Next Follow-up Date
                        </label>
                        <Field
                          type="datetime-local"
                          name="nextFollowupDate"
                          className="form-control form-control-solid border-primary"
                        />
                        <div className="text-danger mt-1">
                          <ErrorMessage name="nextFollowupDate" />
                        </div>
                      </div>

                      <div className="mb-0">
                        <label className="form-label fw-bold">
                          Next Follow-up Note
                        </label>
                        <Field
                          as="textarea"
                          name="nextFollowupNote"
                          className="form-control form-control-solid border-primary"
                          rows={3}
                          placeholder="What happened today? What is the next plan?"
                        />
                      </div>
                    </div>
                  )}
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
                      : isTakeMode
                      ? "Complete & Schedule"
                      : "Save Changes"}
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

export default AddFollowupModal;
