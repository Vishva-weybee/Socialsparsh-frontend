import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import clsx from "clsx";
import PhoneInput, { CountryData } from "react-phone-input-2";
import { countryCodes } from "@src/app/helpers/globalVariables";
import MultiSelect from "@src/app/helpers/CustomSelect";
import {
  createWhatsAppContactAction,
  getListOfUserContactNameAction,
  getWhatsAppContactByIdAction,
  updateWhatsAppContactAction,
} from "@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactAction";
import { connect } from "react-redux";
import { getListOfUserGroupNameAction } from "@src/app/reducers/whatsappReducers/manageGroupReducer/whatsappGroupAction";
import {
  showToastMessageFailure,
  showToastMessageSuccess,
} from "@src/app/helpers/helperFunction";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";

const contactSchema = Yup.object().shape({
  firstName: Yup.string().max(50, "First name must be 50 characters or less"),
  lastName: Yup.string().max(50, "Last name must be 50 characters or less"),
  companyName: Yup.string().max(
    100,
    "Company name must be 100 characters or less"
  ),
  countryCode: Yup.string()
    .required("Country code is required")
    .max(5, "Country code must be 5 characters or less"),
  phoneNumber: Yup.string()
    .required("Mobile number is required")
    .matches(/^[0-9]+$/, "Must be only digits")
    .max(20, "Phone number must be 20 characters or less"),
  email: Yup.string()
    .email("Invalid email format")
    .max(100, "Email must be 100 characters or less"),
  customField1: Yup.string().max(
    100,
    "Custom field 1 must be 100 characters or less"
  ),
  customField2: Yup.string().max(
    100,
    "Custom field 2 must be 100 characters or less"
  ),
  customField3: Yup.string().max(
    100,
    "Custom field 3 must be 100 characters or less"
  ),
  customField4: Yup.string().max(
    100,
    "Custom field 4 must be 100 characters or less"
  ),
  customField5: Yup.string().max(
    100,
    "Custom field 5 must be 100 characters or less"
  ),
});

interface Props {
  addWhatsappContact: (data: any, callback?: Function) => Promise<void>;
  updateWhatsappContact: (data: any, callback?: Function) => Promise<void>;
  loadingCreateContact: boolean;
  ListOfGroup: () => void;
  whatsappGroups: any;
  whatsappContacts: any;
  ListOfContact: () => void;
  onSuccess: () => void;
  selectedContactId?: any;
  getUserContactById: (id: string) => void;
  selectedContactDetail?: any;
  selectedContactDetailLoading?: boolean;
  showFooter?: boolean;
  initialPhoneNumber?: string; // <--- ADD THIS LINE
}

const AddContact = ({
  addWhatsappContact,
  updateWhatsappContact,
  loadingCreateContact,
  ListOfGroup,
  whatsappGroups,
  whatsappContacts,
  ListOfContact,
  onSuccess,
  selectedContactId,
  getUserContactById,
  selectedContactDetail,
  selectedContactDetailLoading,
  showFooter = true,
  initialPhoneNumber = "",
}: Props) => {
  const [currentContactId, setCurrentContactId] = React.useState<string | null>(
    null
  );

  const getContactValue = (field: string, defaultValue: any = "") => {
    return selectedContactId &&
      !selectedContactDetailLoading &&
      selectedContactDetail?.data
      ? selectedContactDetail.data[field] ?? defaultValue
      : defaultValue;
  };

  // const initialValues = {
  //   id: getContactValue("id", 0),
  //   firstName: getContactValue("firstName"),
  //   lastName: getContactValue("lastName"),
  //   email: getContactValue("email"),
  //   companyName: getContactValue("companyName"),
  //   countryCode: getContactValue("countryCode"),
  //   phoneNumber: getContactValue("phoneNumber"),
  //   customField1: getContactValue("customField1"),
  //   customField2: getContactValue("customField2"),
  //   customField3: getContactValue("customField3"),
  //   customField4: getContactValue("customField4"),
  //   customField5: getContactValue("customField5"),
  //   groupIds:
  //     selectedContactId &&
  //     !selectedContactDetailLoading &&
  //     selectedContactDetail?.data
  //       ? selectedContactDetail.data.groups?.map((g: any) => g.id) || []
  //       : [],
  // };

  const initialValues = {
    id: getContactValue("id", 0),
    firstName: getContactValue("firstName"),
    lastName: getContactValue("lastName"),
    email: getContactValue("email"),
    companyName: getContactValue("companyName"),
    // UPDATED LOGIC FOR PHONE NUMBER
    phoneNumber: selectedContactId
      ? getContactValue("phoneNumber")
      : initialPhoneNumber || "",

    // UPDATED LOGIC FOR COUNTRY CODE
    countryCode: selectedContactId
      ? getContactValue("countryCode")
      : initialPhoneNumber
      ? "91"
      : "", // Default to 91 if AI found a number

    customField1: getContactValue("customField1"),
    customField2: getContactValue("customField2"),
    customField3: getContactValue("customField3"),
    customField4: getContactValue("customField4"),
    customField5: getContactValue("customField5"),
    groupIds:
      selectedContactId &&
      !selectedContactDetailLoading &&
      selectedContactDetail?.data
        ? selectedContactDetail.data.groups?.map((g: any) => g.id) || []
        : [],
  };

  useEffect(() => {
    if (selectedContactId && selectedContactId !== currentContactId) {
      setCurrentContactId(selectedContactId);
      getUserContactById(selectedContactId);
    } else if (!selectedContactId && currentContactId) {
      // Reset currentContactId when modal closes
      setCurrentContactId(null);
    }
  }, [selectedContactId]);

  const handleSubmit = (values: any, { setFieldError }: any) => {
    if (
      (selectedContactId &&
        values.phoneNumber !== selectedContactDetail?.data?.phoneNumber) ||
      !selectedContactId
    ) {
      const contactNumbers = (whatsappContacts?.data || []).map(
        (contact: any) => contact.phoneNumber
      );
      if (contactNumbers.includes(values.phoneNumber)) {
        setFieldError("phoneNumber", "Contact number already exists");
        return;
      }
    }
    const callback = (error: any, data?: any) => {
      if (error) {
        const errorMessage =
          error?.response?.data?.message || // <--- Added this (matches your screenshot)
          error?.response?.data?.error?.errorMessage || // Legacy check
          error.message || // Fallback to generic Axios message
          `Failed to ${values.id == 0 ? "Create" : "Update"} Contact`;
        // showToastMessageFailure(error?.response?.data?.error?.errorMessage || error.message || `Failed to ${values.id == 0 ? "Create" : "Update"} Contact`);

        showToastMessageFailure(errorMessage);
      } else {
        showToastMessageSuccess(
          `Contact ${values.id == 0 ? "Created" : "Updated"} successfully`
        );
        typeof onSuccess === "function" && onSuccess();
      }
    };
    if (values.id == 0 || !values.id) {
      addWhatsappContact(values, callback);
    } else {
      updateWhatsappContact(values, callback);
    }
  };

  useEffect(() => {
    ListOfGroup();
    ListOfContact();
  }, []);

  return (
    <div className="card">
      {selectedContactId && selectedContactDetailLoading ? (
        <div className="d-flex justify-content-center align-items-center p-10">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <Formik
          key={selectedContactId}
          initialValues={initialValues}
          validationSchema={contactSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ touched, errors, isSubmitting, values, setFieldValue }) => (
            <>
              <Form id="contact-form">
                {/* First Name Field */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    First Name
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="firstName"
                      maxLength={50}
                      className={clsx(
                        "form-control  ",
                        touched.firstName && errors.firstName && "is-invalid"
                      )}
                      placeholder="Enter first name"
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="firstName"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>

                {/* Last Name Field */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Last Name
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="lastName"
                      maxLength={50}
                      className={clsx(
                        "form-control  ",
                        touched.lastName && errors.lastName && "is-invalid"
                      )}
                      placeholder="Enter last name"
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="lastName"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>

                {/* Company Name Field */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Company Name
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="companyName"
                      maxLength={100}
                      className={clsx(
                        "form-control",
                        touched.companyName &&
                          errors.companyName &&
                          "is-invalid"
                      )}
                      placeholder="Enter company name"
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="companyName"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>

                {/* Country Code and Mobile Number Fields */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Contact Number
                  </label>
                  <div className="col-lg-8 fv-row">
                    <PhoneInput
                      onlyCountries={countryCodes}
                      dropdownClass=""
                      country={"in"}
                      value={values.phoneNumber}
                      onChange={(phone, detail: CountryData) => {
                        // Remove all spaces from phone number
                        const cleanedPhone = phone.replace(/\s/g, "");
                        setFieldValue("phoneNumber", cleanedPhone);
                        setFieldValue("countryCode", detail.dialCode);
                      }}
                      inputClass={clsx(
                        `form-control bg-transparent ${
                          touched.phoneNumber && errors.phoneNumber
                            ? "is-invalid"
                            : "input-mobile"
                        }`
                      )}
                      placeholder="Phone Number"
                      inputStyle={{
                        width: "100%",
                        padding: "0.7rem 0.75rem 0.7rem 60px",
                        border: `1px solid ${
                          touched.phoneNumber && errors.phoneNumber
                            ? "var(--bs-form-invalid-border-color)"
                            : "var(--kt-input-border-color)"
                        }`,

                        color: "var(--kt-input-color)",
                        fontSize: "1.1rem",
                        fontFamily: `var(--bs-body-font-family)`,
                      }}
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="phoneNumber"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Email Address
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="email"
                      name="email"
                      maxLength={100}
                      className={clsx(
                        "form-control",
                        touched.email && errors.email && "is-invalid"
                      )}
                      placeholder="Enter email address"
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>

                {/* Custom Field 1 */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Custom Field 1
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="customField1"
                      maxLength={100}
                      className="form-control"
                      placeholder="Enter custom field 1"
                    />
                  </div>
                </div>

                {/* Custom Field 2 */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Custom Field 2
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="customField2"
                      maxLength={100}
                      className="form-control"
                      placeholder="Enter custom field 2"
                    />
                  </div>
                </div>

                {/* Custom Field 3 */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Custom Field 3
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="customField3"
                      maxLength={100}
                      className="form-control"
                      placeholder="Enter custom field 3"
                    />
                  </div>
                </div>

                {/* Custom Field 4 */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Custom Field 4
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="customField4"
                      maxLength={100}
                      className="form-control"
                      placeholder="Enter custom field 4"
                    />
                  </div>
                </div>

                {/* Custom Field 5 */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Custom Field 5
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name="customField5"
                      maxLength={100}
                      className="form-control"
                      placeholder="Enter custom field 5"
                    />
                  </div>
                </div>

                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Group
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      name="groupIds"
                      component={MultiSelect}
                      options={whatsappGroups?.data.map((group: any) => ({
                        value: group.id,
                        label: group.name,
                      }))}
                      isMulti={true}
                      placeholder="Select Groups"
                      className={"form-control"}
                      onChange={(selectedOptions: any) => {
                        setFieldValue(
                          "groupIds",
                          selectedOptions.length
                            ? selectedOptions.map((item: any) => item.value)
                            : []
                        );
                      }}
                      value={values?.groupIds.map((id: any) => ({
                        value: id,
                        label:
                          whatsappGroups?.data.find(
                            (group: any) => group.id === id
                          )?.name || "",
                      }))}
                    />
                  </div>
                  {/* ... after the Group field ... */}

                  {/* <div className="d-flex justify-content-end mt-10">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loadingCreateContact || isSubmitting}
                    >
                      {!loadingCreateContact ? (
                        <span className="indicator-label">Save Contact</span>
                      ) : (
                        <span
                          className="indicator-progress"
                          style={{ display: "block" }}
                        >
                          {PLEASE_WAIT}
                          <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
                        </span>
                      )}
                    </button>
                  </div> */}
                  {showFooter && (
                    <div className="d-flex justify-content-end mt-10">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loadingCreateContact || isSubmitting}
                      >
                        {!loadingCreateContact ? (
                          <span className="indicator-label">Save Contact</span>
                        ) : (
                          <span
                            className="indicator-progress"
                            style={{ display: "block" }}
                          >
                            {PLEASE_WAIT}
                            <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
                          </span>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </Form>
            </>
          )}
        </Formik>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  loadingCreateContact: state.whatsappContactCreateReducer.loading,
  whatsappGroups: state.whatsappGroupListReducer.data,
  whatsappContacts: state.whatsappContactListReducer.data,
  loadingContact: state.whatsappContactListReducer.loading,
  selectedContactDetail: state.whatsappContactByIdReducer.data,
  selectedContactDetailLoading: state.whatsappContactByIdReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  addWhatsappContact: (data: any, callback?: Function) =>
    dispatch(createWhatsAppContactAction(data, callback)),
  updateWhatsappContact: (data: any, callback?: Function) =>
    dispatch(updateWhatsAppContactAction(data, callback)),
  ListOfGroup: () => dispatch(getListOfUserGroupNameAction()),
  ListOfContact: () => dispatch(getListOfUserContactNameAction()),
  getUserContactById: (id: string) =>
    dispatch(getWhatsAppContactByIdAction(id)),
});

export default connect(mapStateToProps, mapDispatchToProps)(AddContact);
