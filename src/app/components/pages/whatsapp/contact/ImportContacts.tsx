import React, { useEffect, useState } from 'react';
import DownloadLinkButton from '@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/DownloadLinkButton';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from "yup";
import * as XLSX from "xlsx";
import { PLEASE_WAIT, SAMPLE_USER_CONTACTS } from '@src/app/helpers/GlobalConstants';
import MultiSelect from '@src/app/helpers/CustomSelect';
import { getListOfUserGroupNameAction } from '@src/app/reducers/whatsappReducers/manageGroupReducer/whatsappGroupAction';
import { connect } from 'react-redux';
import { ImportWhatsAppContactAction } from '@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactAction';
import saveAs from 'file-saver';
import { showToastMessageFailure } from '@src/app/helpers/helperFunction';

interface Contacts {
  No: number;
  FirstName?: string;
  LastName?: string;
  Email?: string;
  CompanyName?: string;
  CountryCode: string;
  PhoneNumber: string;
  CustomField1?: string;
  CustomField2?: string;
  CustomField3?: string;
  CustomField4?: string;
  CustomField5?: string;
  OptIn: number;
}
interface importContactRecord {
  contacts: Contacts[] | null;
  groupIds: number[] | null;
  duplicateHandlingOption?: string;
  splitGroupSize?: number | null;
  splitGroupName?: string | null;
}

interface props {
  whatsappGroups: any;
  ListOfGroup: () => void;
  ImportContacts: (data: importContactRecord, callback: Function) => void;
}


const ImportContacts = ({ whatsappGroups, ListOfGroup, ImportContacts }: props) => {
  const [jsonData, setJsonData] = useState<Contacts[] | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [response, setResponse] = useState<any>();

  interface initialValuesInterface {
    excelFile: null;
    groupIds: number[];
    duplicateHandlingOption: string;
    splitGroupSize: number | null;
    splitGroupName: string;
  }
  const [initialValues, setInitialValues] = useState<initialValuesInterface>({
    excelFile: null,
    groupIds: [],
    duplicateHandlingOption: "DoNothing",
    splitGroupSize: null,
    splitGroupName: "",
  });

  const validationSchema = Yup.object().shape({
    excelFile: Yup.mixed().required("Excel File is required"),
  });

  useEffect(() => {
    ListOfGroup();
  }, []);

  const callback = (error: any, data?: any) => {
    if (error) {
      var errorData = error.response.data;
      const errors = errorData.errors;
      const parsedErrors = Object.entries(errors).map(([key, messages]: any) => {
        const match = key.match(/Contacts\[(\d+)\]\.(\w+)/);
        if (match) {
          const index = parseInt(match[1]) + 1; // +1 for human-readable numbering
          const field = match[2];
          return `${messages[0]} in Contact No. ${index}`;
        }
        return messages[0]; // fallback
      });
      showToastMessageFailure(parsedErrors.join(", "));
    } else {
      setResponse(data);
    }
    setIsSubmitted(false);
  }

  const importContactsHandler = (values: initialValuesInterface) => {
    if (jsonData == null) {
      setIsSubmitted(false);
    } else {
      setIsSubmitted(true);
    }

    const newContacts: importContactRecord = {
      contacts: jsonData,
      groupIds: values.groupIds,
      duplicateHandlingOption: values.duplicateHandlingOption,
      splitGroupSize: values.splitGroupSize && values.splitGroupSize > 0 ? values.splitGroupSize : null,
      splitGroupName: values.splitGroupName || null,
    };

    setResponse(null);
    ImportContacts(newContacts, callback);
  };

  // read the data from file
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: Function,
    setFieldError: Function
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFieldError("excelFile", "No file selected. Please select an Excel file.");
      return;
    }
    if (
      file.type == "application/vnd.ms-excel" ||
      file.name.endsWith(".xlsx") ||
      file.name.endsWith(".xls")
    ) {
      setFieldValue(`excelFile`, file);
      setFieldError("excelFile", "");
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        if (!event.target) return;

        const binaryString = event.target.result as string;
        const workbook = XLSX.read(binaryString, { type: "binary" });

        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data: Contacts[] = XLSX.utils.sheet_to_json(sheet);
        
        // Remove spaces from phone numbers in imported data
        const cleanedData = data.map(contact => ({
          ...contact,
          PhoneNumber: contact.PhoneNumber ? String(contact.PhoneNumber).replace(/\s/g, '') : contact.PhoneNumber
        }));
        
        setJsonData(cleanedData);
      };

      reader.readAsBinaryString(file);
    } else {
      setFieldError(
        "excelFile",
        "Invalid file type. Please select an Excel file."
      );
    }
  };

  const exportToExcel = (response: any) => {
    const invalidContacts = response.data.notProperContactData || [];
    
    if (!invalidContacts || invalidContacts.length === 0) {
      showToastMessageFailure("No invalid contacts to export");
      return;
    }
    
    // Format data to match import file format exactly (with same column headers as import file)
    // Handle both camelCase and PascalCase property names from backend
    const formattedData = invalidContacts.map((contact: any, index: number) => {
      // Handle both camelCase and PascalCase property names
      // Also check for any variations in property names
      const firstName = contact.FirstName || contact.firstName || contact["First Name"] || "";
      const lastName = contact.LastName || contact.lastName || contact["Last Name"] || "";
      const email = contact.Email || contact.email || "";
      const companyName = contact.CompanyName || contact.companyName || contact["Company Name"] || contact.Company || "";
      const countryCode = contact.CountryCode || contact.countryCode || contact["Country Code"] || contact.Cc || "";
      const phoneNumber = contact.PhoneNumber || contact.phoneNumber || contact["Phone Number"] || contact["Phone Nun"] || "";
      const customField1 = contact.CustomField1 || contact.customField1 || contact["Custom Field 1"] || contact["Custom Fie"] || "";
      const customField2 = contact.CustomField2 || contact.customField2 || contact["Custom Field 2"] || "";
      const customField3 = contact.CustomField3 || contact.customField3 || contact["Custom Field 3"] || "";
      const customField4 = contact.CustomField4 || contact.customField4 || contact["Custom Field 4"] || "";
      const customField5 = contact.CustomField5 || contact.customField5 || contact["Custom Field 5"] || "";
      
      // Handle OptIn - can be boolean or number
      let optIn = 0;
      if (contact.OptIn !== undefined) {
        optIn = typeof contact.OptIn === 'boolean' ? (contact.OptIn ? 1 : 0) : (contact.OptIn || 0);
      } else if (contact.optIn !== undefined) {
        optIn = typeof contact.optIn === 'boolean' ? (contact.optIn ? 1 : 0) : (contact.optIn || 0);
      }
      
      const reason = contact.Reason || contact.reason || "";
      
      return {
        "No": index + 1,
        "FirstName": firstName,
        "LastName": lastName,
        "Email": email,
        "CompanyName": companyName,
        "CountryCode": countryCode,
        "PhoneNumber": phoneNumber,
        "CustomField1": customField1,
        "CustomField2": customField2,
        "CustomField3": customField3,
        "CustomField4": customField4,
        "CustomField5": customField5,
        "OptIn": optIn,
        "Reason": reason,
      };
    });

    // Create worksheet with proper column order matching import file format
    const worksheet = XLSX.utils.json_to_sheet(formattedData, {
      header: ["No", "FirstName", "LastName", "Email", "CompanyName", "CountryCode", "PhoneNumber", "CustomField1", "CustomField2", "CustomField3", "CustomField4", "CustomField5", "OptIn", "Reason"],
      skipHeader: false,
    });

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // Buffer to store the generated Excel file
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    saveAs(blob, "Duplicate_And_Invalid_Contacts.xlsx");
  };

  return (
    <div className="card">
      <div className="mb-6">
        <DownloadLinkButton
          exportFileLink={SAMPLE_USER_CONTACTS}
          sheetName="Sample Contacts"
        />
        <p className="text-gray-600 mt-2">
          Download the sample file to see the required format for importing contacts.
        </p>
      </div>

      <Formik
        initialValues={initialValues}
        onSubmit={(values) => importContactsHandler(values)}
        enableReinitialize
        validationSchema={validationSchema}
      >
        {({ values, touched, errors, setFieldValue, setFieldError }) => {
          return (
            <Form>
              <div className='mb-5'>
                <div className="form-label fw-bold fs-6 required ms-1">
                  Excel File With Contacts
                </div>
                <input
                  className={`form-control form-control-lg form-control-solid ${touched["excelFile"] &&
                    errors["excelFile"] &&
                    "is-invalid inValidBorder"
                    }`}
                  type="file"
                  name={`excelFile`}
                  accept=".xls, .xlsx, application/vnd.ms-excel"
                  onChange={async (event: any) => {
                    handleFileChange(event, setFieldValue, setFieldError);
                  }}
                />
                <div className="fv-plugins-message-container">
                  <ErrorMessage
                    name={`excelFile`}
                    component="div"
                    className="fv-help-block"
                  />
                </div>
              </div>
              <div className='mb-5'>
                <div className="form-label fw-bold fs-6 ms-1">
                  Groups
                </div>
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
                    setFieldValue("groupIds", selectedOptions.length ? selectedOptions.map((item: any) => item.value) : []);
                  }}
                  value={values?.groupIds.map((id: any) => ({
                    value: id,
                    label: whatsappGroups?.data.find((group: any) => group.id === id)?.name || '',
                  }))}
                />
              </div>
              <div className='mb-5'>
                <div className="form-label fw-bold fs-6 ms-1">
                  Duplicate Contact
                </div>
                <Field
                  as="select"
                  name="duplicateHandlingOption"
                  className="form-control form-control-lg form-control-solid"
                >
                  <option value="DoNothing">Do nothing</option>
                  <option value="UpdateData">Update Data</option>
                  <option value="UpdateGroups">Update Groups</option>
                  <option value="UpdateDataAndGroups">Update Data and Groups</option>
                </Field>
                <div className="fv-plugins-message-container">
                  <ErrorMessage
                    name="duplicateHandlingOption"
                    component="div"
                    className="fv-help-block"
                  />
                </div>
              </div>
              <div className='mb-5'>
                <div className="form-label fw-bold fs-6 ms-1">
                  Split Group Size (Optional)
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <Field
                      type="number"
                      name="splitGroupSize"
                      placeholder="Size (e.g., 2000)"
                      className="form-control form-control-lg form-control-solid"
                      min="1"
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="splitGroupSize"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                    <div className="form-text">Number of contacts per group</div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <Field
                      type="text"
                      name="splitGroupName"
                      placeholder="Name (e.g., Grp)"
                      className="form-control form-control-lg form-control-solid"
                    />
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="splitGroupName"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                    <div className="form-text">Group name prefix</div>
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-end">
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? PLEASE_WAIT : "Import Contacts"}
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>

      {(response && !isSubmitted) && (
        <div className="card bg-secondary t-secondary rounded p-3 mt-4">
          <div className="pb-1 pe-0 ps-0 d-flex justify-content-between align-items-center">
            <div className="fs-2 fw-bold">Excel Overview</div>
            <span className="badge badge-light-success fs-6 fw-bold my-2">
              Total Contacts &nbsp;
              <span className="text-dark bg-white fs-6 round-pill">
                {response.data.totalContacts}
              </span>
            </span>
          </div>

          <div className='d-flex flex-column gap-2'>
            {[
              {
                title: "Contact Added",
                label: "New Contact",
                count: response?.data?.successCount,
                badgeClass: "badge-light-success",
              },
              {
                title: "Duplicate Contact",
                label: "Duplicate Contact",
                count: response?.data?.duplicateCount,
                badgeClass: "badge-light-warning",
              },
              {
                title: "Contact Failed",
                label: "Failed Contact",
                count: response?.data?.failedCount,
                badgeClass: "badge-light-danger",
              },
            ].map((item, index) => (
              <div className='card p-2' key={index}>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="fs-5 fw-bold">{item.title}</div>
                  <span className={`badge ${item.badgeClass} fs-6 fw-bold`}>
                    {item.label}&nbsp;
                    <span className="text-dark bg-white fs-6 round-pill">
                      {item.count}
                    </span>
                  </span>
                </div>
              </div>
            ))}

            { response?.data?.notProperContactData?.length > 0 &&
              <div className='p-2'>
                <div className="d-flex justify-content-end align-items-center">
                  <button
                    disabled={
                      response?.data?.notProperContactData?.length > 0
                        ? false
                        : true
                    }
                    className="btn btn-primary btn-sm"
                    onClick={() => exportToExcel(response)}
                  >
                    Download Invalid Contacts
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  whatsappGroups: state.whatsappGroupListReducer.data,
});

const mapDispatchToProps = (dispatch: any) => ({
  ListOfGroup: () => dispatch(getListOfUserGroupNameAction()),
  ImportContacts: (data: any, callback: Function) => dispatch(ImportWhatsAppContactAction(data, callback)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ImportContacts);
