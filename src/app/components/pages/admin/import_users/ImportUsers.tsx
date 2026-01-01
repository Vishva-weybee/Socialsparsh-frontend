import Loader from "@src/app/components/commomComponent/common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { UserData } from "@src/app/services/admin/user";
import { SubscriptionPlanData } from "@src/app/services/admin/subscriptionPackages";
import { useQuery } from "@tanstack/react-query";
import Select from "react-select";
import { importUsers } from "@src/app/services/admin/user";
import { GetActiveSubscriptionPlans } from "@src/app/reducers/subscriptionPlans/subscriptionPlanService";
import {
  Record,
  getUserWithRoleDetailService,
} from "@src/app/reducers/adminReducers/userWithRolesDetails/userWithRolesDetailService";
import {
  PLEASE_WAIT,
  SAMPLE_IMPORT_USERS,
  SUBMIT,
} from "@src/app/helpers/GlobalConstants";
import DownloadLinkButton from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/DownloadLinkButton";
import { InputImage } from "@src/app/components/commomComponent/common/InputImage/InputImage";
import * as Yup from "yup";
import { CMS_USER_IMG } from "@src/app/helpers/config";
import axios, { AxiosResponse } from "axios";
import ResponseImportUsers from "./ResponseImportUser";
import { toast } from "react-toastify";
import { customizeShowToastMessageError } from "@src/app/helpers/helperFunction";
import ImportUserTitle from "./ImportUserTitle";

interface plan {
  name: string;
  id: number;
}
interface userRecords {
  No: number;
  mobile: string;
  companyName: string;
  logo: string;
  address1: string;
  address2: string;
  email: string;
  firstName: string;
  lastName: string;
  cityStatePincode: string;
}
interface ResponceUsersModel {
  data: {
    repeatedUsers: number;
    userAlreadyRegister: number;
    userRegister: number;
    cardCreated: number;
    totalUsers: number;
    notProperUserData: userRecords[];
  };
}
interface importUserRecord {
  ReferenceId: string;
  plan: number;
  defaultLogo: string;
  users: userRecords[] | null;
}

const ImportUsers = () => {
  const [isImageUploading, setIsImageUploading] = useState(false);

  const validationSchemaEdit = Yup.object().shape({
    coverImageURL: Yup.string().required("Image is required"),
    excelFile: Yup.mixed().required("Excel File is required"),
  });

  const onChangeFun = async (
    event: any,
    name: string,
    setFieldValue: Function
  ) => {
    setIsImageUploading(true);
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    try {
      const { data } = await axios.post(CMS_USER_IMG, formData);
      await setFieldValue(name, data.data);
      await setIsImageUploading(false);
    } catch (err: any) {}
  };

  //for upload and read data from xlsx file
  const [jsonData, setJsonData] = useState<userRecords[] | null>(null);
  const [planId, setPlan] = useState(0);
  const [referenceBy, setReferenceId] = useState("");
  const [companyData, setCompanyData] = useState<Record[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [responce, setResponce] = useState<ResponceUsersModel>();
  const { setSearchParams, searchParams } = useSearchObj();
  const { searchObj } = useSearchObj();

  const { isPending } = useQuery({
    queryKey: [["cron_log"], ["subscription_plan"]],
    refetchOnWindowFocus: false,
  });

  const { data: users, isPending: loadingCronType } = useQuery({
    queryKey: ["users"],
    queryFn: async () => getSearchedUser(),
    refetchOnWindowFocus: false,
  });

  async function getSearchedUser() {
    searchObj.IsExport = true;
    searchObj.SortColumn = 'companyname';
    searchObj.SortType ='asc';
    searchObj.StatusId=4;
    const result = await getUserWithRoleDetailService(searchObj);
    var userRecords = result.data.data.records.filter(
      (user) => user.statusId == 4
    );
    setCompanyData(userRecords); // You can do further processing here
    return result;
  }
  interface initialValuesIntefrace {
    coverImageURL: string;
    excelFile: null;
  }
  const [initialValues, setInitialValues] = useState<initialValuesIntefrace>({
    coverImageURL: "",
    excelFile: null,
  });

  //get all subscription plan
  const { data: subscriptionPlanData, isPending: loadingSubscriptionPlan, error: subscriptionPlanError } =
    useQuery({
      queryKey: ["subscription_plan"],
      queryFn: GetActiveSubscriptionPlans,
      refetchOnWindowFocus: false,
    });

  // Loader when api call
  if (loadingCronType || loadingSubscriptionPlan) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }

  // Handle error case
  if (subscriptionPlanError) {
    toast.error("Failed to load subscription plans. Please refresh the page.");
  }

  // create subscription plan list for drop down
  const subscriptionPlanArr: SubscriptionPlanData[] =
    subscriptionPlanData?.data?.map((plan: plan) => {
      return {
        label: plan.name || "No Plan Name",
        value: plan.id,
      };
    }) || [];

  // read the data from file
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: Function,
    setFieldError: Function
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFieldError(
        "excelFile",
        "No file selected. Please select an Excel file."
      );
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
        const data: userRecords[] = XLSX.utils.sheet_to_json(sheet);

        setJsonData(data);
      };

      reader.readAsBinaryString(file);
    } else {
      setFieldError(
        "excelFile",
        "Invalid file type. Please select an Excel file."
      );
    }
  };

  // submit form
  const importUsersHandler = (values: initialValuesIntefrace) => {
    if (jsonData == null) {
      setIsSubmitted(false);
    } else {
      setIsSubmitted(true);
    }

    const newUsers: importUserRecord = {
      ReferenceId: referenceBy,
      plan: planId,
      defaultLogo: values.coverImageURL,
      users: jsonData,
    };
    importUsers(newUsers)
      .then((res) => {
        if (res.data.success) {
          setIsSubmitted(false);
          setResponce(res.data);
        }
      })
      .catch((error) => {
        var errorData = error.response.data;
        const errors = errorData.errors;
        const errorFields = ["FirstName", "LastName", "CompanyName", "Country"];

        // Construct error message
        let errorMessage = "";

        errorFields.forEach((field) => {
          if (errors["Users[0]." + field] && errors["Users[0]." + field][0]) {
            errorMessage += `${errors["Users[0]." + field][0]}`;
          }
        });

        // If no error message exists, display a generic error
        if (!errorMessage)
          errorMessage = "An error occurred while processing the request";
        customizeShowToastMessageError(errorMessage);
        setIsSubmitted(false);
        setIsImageUploading(false);
      });
  };

  //download file for not proper use list
  const exportToExcel = (responce: ResponceUsersModel) => {
    const worksheet = XLSX.utils.json_to_sheet(responce.data.notProperUserData);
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

    saveAs(blob, "exportedData.xlsx");
  };
  return (
    <>
      <ImportUserTitle />
      <div className="card mb-5 mb-xl-10 " id="kt_profile_details_view">
        <div className="card-body">
          <Formik
            initialValues={initialValues}
            onSubmit={(values) => importUsersHandler(values)}
            enableReinitialize
            validationSchema={validationSchemaEdit}
          >
            {({ values, touched, errors, setFieldValue, setFieldError }) => {
              return (
                <Form className="mb-6">
                  <div className="row mb-6">
                    <div className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Excel File With Users
                    </div>
                    <div className="col-lg-6">
                      <input
                        className={`form-control form-control-lg form-control-solid ${
                          touched["excelFile"] &&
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

                    <div className="col-lg-2">
                      <DownloadLinkButton
                        sheetName="Sample"
                        exportFileLink={SAMPLE_IMPORT_USERS}
                      />
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Default Logo Image
                    </label>
                    <div className="col-lg-8">
                      <InputImage
                        name={`coverImageURL`}
                        disabled={false}
                        onChangeFun={onChangeFun}
                        setFieldValue={setFieldValue}
                        defaultValue={values?.coverImageURL}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`coverImageURL`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6"
                      htmlFor={`primary_Font`}
                    >
                      Plan
                    </label>
                    <div className="col-lg-8">
                      <Select
                        placeholder="Select Plan"
                        options={subscriptionPlanArr}
                        className="min-w-225px text-dark"
                        onChange={(e: any) => {
                          const selectedValue = e ? e.value : "";
                          if (selectedValue === "") {
                            setSearchParams({ ...searchObj });
                          } else {
                            setPlan(selectedValue);
                            setSearchParams({
                              PageNumber: "1",
                              SubscriptionPlan: selectedValue,
                              ...searchObj,
                            });
                          }
                        }}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`primary_Font`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6"
                      htmlFor={`primary_Font`}
                    >
                      Reference By
                    </label>
                    <div className="col-lg-8">
                      <Select
                        placeholder="Select Company"
                        options={companyData}
                        getOptionLabel={(item: Record) => item.companyName}
                        getOptionValue={(item: Record) => item.id}
                        className="min-w-225px text-dark"
                        onChange={(e: any) => {
                          const selectedValue = e ? e.id : "";
                          if (selectedValue === "") {
                            setSearchParams({ ...searchObj });
                          } else {
                            setReferenceId(selectedValue);
                          }
                        }}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`primary_Font`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitted || isImageUploading}
                    >
                      {isSubmitted || isImageUploading ? PLEASE_WAIT : SUBMIT}
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
          {responce && (
            <div className="card-body bg-secondary t-secondary rounded">
              <div className="fs-2">
                <div className="pb-4 pe-0 ps-0 d-flex justify-content-between">
                  <div className="fs-1 fw-bold">Excel Overview</div>
                  <span className="badge badge-light-success fs-5 fw-bold my-2">
                    Total Records &nbsp;
                    <span className="text-dark bg-white fs-5 round-pill">
                      {responce.data.totalUsers}
                    </span>
                  </span>
                </div>
              </div>
              <div className="row">
                <ResponseImportUsers
                  title="Users Registered "
                  tag="New"
                  color="success"
                  value={responce.data.userRegister}
                />
                <ResponseImportUsers
                  title="Existing Users"
                  tag="Old"
                  color="danger"
                  value={responce.data.userAlreadyRegister}
                />
                <ResponseImportUsers
                  title="Duplicate Users"
                  tag="Duplicate"
                  color="danger"
                  value={responce.data.repeatedUsers}
                />
                <ResponseImportUsers
                  title="Cards Created"
                  tag="New"
                  color="success"
                  value={responce.data.cardCreated}
                />
                <div className="col-xl-4 col-md-6 mb-6">
                  <div className="card card-xl-stretch bgi-no-repeat overflow-hidden border">
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between flex-column my-lg-0 my-2 pr-3">
                        <p className="card-title fw-bold text-white fs-2 text-dark mt-0 mb-0">
                          Invalid User Data &nbsp;{" "}
                          <span className="badge badge-light-danger fs-5 fw-bold my-2">
                            {responce.data.notProperUserData.length}
                          </span>
                        </p>
                        <span className="text-muted">
                          <div className="d-flex justify-content-start">
                            <button
                              disabled={
                                responce.data.notProperUserData.length > 0
                                  ? false
                                  : true
                              }
                              className="btn btn-primary btn-sm"
                              onClick={() => exportToExcel(responce)}
                            >
                              Download
                            </button>
                          </div>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ImportUsers;
