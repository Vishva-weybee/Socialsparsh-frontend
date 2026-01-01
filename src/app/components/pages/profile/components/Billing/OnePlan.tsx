import React, { useEffect, useState } from "react";
import { PlanModel } from "./BillingStatus";
import clsx from "clsx";
import AddEditUserPlan from "./AddEditUserPlan";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import paymentReminder from "../../../../../assets/images/payment-reminder.png";
import renewalReminder from "../../../../../assets/images/renewal.png";
import {
  cancelUserBillDetail,
  deleteUserBillDetail,
  getUserPlanDetails,
  updatePaymentReminder,
  updateRenewalReminder,
} from "@src/app/reducers/billingReducer/billingAction";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import { useParams } from "react-router";
import moment from "moment";
import UserApps from "../../UserApps";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import InvoicePDF from "./InvoicePDF";
import { CanvasModal } from "../../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import {
  InvoiceDataInterface,
  getInvoice,
} from "@src/app/services/user/invoice";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { GET_PAYMENT_URL } from "@src/app/helpers/config";
import { capitalizeFirstLetter } from "@src/app/helpers/helperFunction";
import { Field } from "formik";
import { boolean } from "yup";
import '../../../../../assets/styles/common/style.scss';

interface formFieldModel {
  field: string;
  property: string;
}
const formFields: formFieldModel[] = [
  { field: "Plan", property: "subscriptionPlanName" },
  { field: "Amount", property: "price" },
  { field: "Plan Validity", property: "planValidity" },
  { field: "Invoice Date", property: "invoiceDate" },
  { field: "Invoice Number", property: "invoiceNumber" },
  { field: "Payment Mode", property: "paymentMethod" },
  { field: "Payment Date", property: "paymentDate" },
  { field: "Other Detail", property: "otherDetails" },
];

interface OnePlanModel {
  plan: PlanModel;
}

export const OnePlan: React.FC<OnePlanModel> = ({ plan }) => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isAlert, setIsAlert] = useState<boolean>(false);
  const [isCancelAlert, setIsCancelAlert] = useState<boolean>(false);
  const [modalData, setModalData] = useState<InvoiceDataInterface | null>(null);
  const [isRenewal,setIsRenewal] = useState(plan.isRenewalReminder);
  const [isSubPlanRenewal,setIsSubPlanRenewal] = useState<any[]>();
  const [isPaymentReminder,setIspaymentReminder] = useState(plan.isPaymentReminder);
  const [accordian,SetAccordian]=useState(false);

  const { id } = useParams(); 

  const dispatch = useAppDispatch();
  const { loading, data, error } = useAppSelector(
    (state) => state.loginDetailsReducer
  );

  useEffect(()=>{
    if(plan.userSubPlans != null){
      setIsSubPlanRenewal(plan.userSubPlans.map((item:any)=>item.isRenewalReminder))
    }
  },[])

  const handleUpdateRenewalReminder = (error: any, result?: any) => {
    if (error) {
      setIsRenewal((renewal)=> !renewal)
    }
  };
  const handleUpdateSubRenewalReminder = (error: any, result?: any,index?:any) => {
    if (error) {
      if(index != null && isSubPlanRenewal != undefined){
     setIsSubPlanRenewal((renewal:any) =>
      renewal.map((item: any, i: any) =>
        i == index ? !item : item
      )
    );
    }                
    } 
  };
  const handleUpdatePaymentReminder = (error: any, result?: any) => {
    if (error) {
      setIspaymentReminder((renewal)=> !renewal)
    } 
  };
  
  const handleDelete = () => {
    dispatch(
      deleteUserBillDetail(
        Number(plan.id),
        () => id && dispatch(getUserPlanDetails(id + ""))
      )
    );
    setIsAlert(false);
  };
  const handleCancel = () => {
    dispatch(
      cancelUserBillDetail(
        id,
        Number(plan.id),
        () => id && dispatch(getUserPlanDetails(id + ""))
      )
    );
    setIsAlert(false);
  };
  const [InvoiceLoading, setInvoiceLoading] = useState(false);
  const getInvoiceData = (PlanId: number) => {
    if (PlanId) {
      setInvoiceLoading(true);
      getInvoice(PlanId, id)
        .then((res) => setModalData(res.data?.data))
        .finally(() => setInvoiceLoading(false));
    }
  };
  const planValidity = `${moment(plan.startDate as string).format(
    "DD-MM-YYYY"
  )} to ${moment(plan.endDate as string).format("DD-MM-YYYY")}`;
  return (
    <div
      className={clsx("accordion-item", {
        "border-primary border border-dashed": plan?.isActive,
      })}
   
    >
      <h2
        className="accordion-header"
        id={`kt_accordion_${Number(plan.id)}_header_${Number(plan.id)}`}
      >
        <button
          className={`accordion-button fs-4 fw-bold ${
            !plan?.isActive && "collapsed"
          }`}
          type="button"
          data-bs-toggle={"collapse"}
          data-bs-target={`#kt_accordion_${Number(plan.id)}_body_${Number(
            plan.id
          )}`}
          aria-expanded={"false"}
          aria-controls={`kt_accordion_${Number(plan.id)}_body_${Number(
            plan.id
          )} `
        
        }
        >
          <div className="d-flex flex-wrap gap-1 align-align-items-start flex-column flex-sm-row align-items-sm-center">
          <div>
          {plan.status === "Canceled" ? (
            <del>{plan.subscriptionPlanName}</del>
          ) : (
            `${plan.subscriptionPlanName}`
          )}
          </div>
          <div
            className={`fs-6 fw-normal ps-sm-5 ${
              plan.status === "Canceled" && "text-decoration-line-through"
            }`}
          >
            {planValidity}
          </div>
          {plan?.isActive && (
            <div
              className="position-absolute"
              style={{ top: "-12px", right: "10px" }}
            >
              <span className="badge badge-primary">Active</span>
            </div>
          )}

         <div className="d-flex justify-content-start justify-content-sm-between gap-7 flex-wrap ps-0 ps-sm-4 reminder">
         {data?.roleAndPermissions?.roleName === "Admin" && (
           <div className="form-check form-check-solid form-check-custom form-switch">
           <span style={{paddingRight:'10px'}} className="tooltip-container">
            <img className="image" src={paymentReminder} alt="" style={{width:'41px',marginTop:'-11px'}}/>
            <span className="tooltip-text">Payment Reminder</span>
            </span> 
           <input
             type="checkbox"
             className="form-check-input w-sm-40px h-sm-23px w-35px h-25px cursor-pointer"
             id="googleswitch"
             name={`isPaymentReminder`}
             onChange={() => { }}
             onClick={(e) => {
              e.stopPropagation();
              setIspaymentReminder((paymentReminder)=> !paymentReminder)
              // Dispatch the action with a callback
             dispatch(updatePaymentReminder(!isPaymentReminder,plan.id, handleUpdatePaymentReminder));
             }}
            checked={isPaymentReminder}
           />
         </div>
         )}

         {data?.roleAndPermissions?.roleName === "Admin" && (
           <div className="form-check form-check-solid form-check-custom form-switch" >
           <span style={{paddingRight:'10px'}} className="tooltip-container">
           <img className="image" src={renewalReminder} alt="" style={{width:'38px',height:'36px'}} />
           <span className="tooltip-text">Renewal Plan Reminder</span>  
            </span> 
           <input
             type="checkbox"
             className="form-check-input w-sm-40px h-sm-23px w-35px h-25px cursor-pointer"
             id="googleswitch"
             name={`isRenewal`}
             onChange={() => { }}
             onClick={(e) => {
              e.stopPropagation();
              setIsRenewal((renewal)=> !renewal)
              // Dispatch the action with a callback
             dispatch(updateRenewalReminder(!isRenewal,plan.id,handleUpdateRenewalReminder));
             }}
            checked={isRenewal}
           />
          
         </div>
         )}
         </div>
      </div>
        </button>
      </h2>
      <div
        id={`kt_accordion_${Number(plan.id)}_body_${Number(plan.id)}`}
        className={`accordion-collapse collapse ${plan?.isActive && "show"}`}
        aria-labelledby={`kt_accordion_${Number(plan.id)}_header_${Number(
          plan.id
        )}`}
        data-bs-parent={`#kt_accordion_${Number(plan.id)}`}
      >
        <div className="accordion-body p-5">
          <div className={clsx("rounded position-relative")}>
            {data?.roleAndPermissions?.roleName === "Admin" && !isEdit ? (
              <div
                className="subscription-plan-button"
              >
                {plan.price > 0 && (
                  <button
                    className="btn btn-light-success btn-sm"
                    onClick={() => getInvoiceData(plan.id)}
                    disabled={InvoiceLoading}
                  >
                    {InvoiceLoading && (
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                    )}
                    {capitalizeFirstLetter(plan.invoiceType)}
                  </button>
                )}
                <button
                  className="btn btn-sm btn-primary ms-3"
                  onClick={() => setIsEdit(true)}
                >
                  Edit
                </button>
                {plan?.invoiceNumber == null ? (
                  <button
                    className="btn btn-sm btn-light-danger ms-3"
                    onClick={() => setIsAlert(true)}
                  >
                    Delete
                  </button>
                ) : plan?.status != "Canceled" ? (
                  <button
                    className="btn btn-sm btn-light-danger ms-3"
                    onClick={() => setIsCancelAlert(true)}
                  >
                    Cancel
                  </button>
                ) : (
                  <></>
                )}
              </div>
            ) : (
              <div
                className="subscription-plan-button"
              >
                {!isEdit &&
                  plan.paymentLink &&
                  plan.status != "Canceled" &&
                  plan.status != "Paid" && (
                    <button
                      className="btn btn-sm btn-primary me-3"
                      onClick={() => {
                        localStorage.setItem("_t", plan.paymentLogId);
                        window.open(plan.paymentLink, "_self");
                      }}
                    >
                      Pay Now
                    </button>
                  )}
                {data?.roleAndPermissions?.roleName !== "Admin" &&
                  plan.price > 0 && (
                    <span
                      className="btn btn-light-success btn-sm"
                      onClick={() => getInvoiceData(plan.id)}
                    >
                      {InvoiceLoading && (
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                      )}
                      {capitalizeFirstLetter(plan.invoiceType)}
                    </span>
                  )}
              </div>
            )}

            {!isEdit ? (
              <>
                {formFields.map((x: formFieldModel, i: number) => {
                  const currProp = plan[x.property as keyof PlanModel];
                  let currPropValue = "";
                  let showCurrent = true;
                  if (x.property === "planValidity") {
                    currPropValue = planValidity;
                  } else if (x.property.includes("Date")) {
                    currPropValue = currProp
                      ? moment(currProp as string).format("DD-MM-YYYY")
                      : "-";
                  } else {
                    currPropValue = currProp || "-";
                  }

                  if (
                    x.property === "invoiceNumber" ||
                    x.property === "invoiceDate"
                  ) {
                    showCurrent = currProp != null;
                  }

                  if (!showCurrent) {
                    return null;
                  }
                  
                  return (
                    <div
                      className={clsx("row", {
                        "mb-6": i != formFields.length - 1,
                      })}
                      key={i}
                    >
                      <label className="col-lg-4 fw-semibold text-muted">
                        {x.field}
                      </label>
                      <div className="col-lg-6">
                        <span
                          className="fw-bold fs-6 text-gray-800"
                          style={{ whiteSpace: "pre-line" }}
                        >
                          {currPropValue}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* {plan.paymentDetails.invoiceNumber && (
                  <PDFViewer width={1000} height={500} showToolbar={true}>
                    <InvoicePDF data={plan} companyDetails={companyDetails} />
                  </PDFViewer>
                )} */}
                <div className="separator border-gray-300 mt-8 mb-3"></div>
                <UserApps plan={plan} />
              </>
            ) : (
              <AddEditUserPlan
                isEditing={true}
                plan={plan}
                cancelFun={() => setIsEdit(false)}
              />
            )}
            {plan.userSubPlans.length > 0 && !isEdit && (
              <div className="row border-top p-3">
                <div className="row py-3 flex-row">
                  <span className="col fs-sm-5 fs-6 text-dark fw-bold">
                    Additional Plan Name
                  </span>
                  <span className="col fs-sm-5 fs-6 text-dark fw-bold">
                  Plan Validity
                  </span>
                  <span className="col fs-sm-5 fs-6 text-dark fw-bold">
                    Amount
                  </span>
                  <span className="col fs-sm-5 fs-6 text-dark fw-bold">
                    Other Details
                  </span>
                  <span className="col fs-sm-5 fs-6 text-dark fw-bold">
                    Set Renewal Reminder
                  </span>
                </div>
                {plan.userSubPlans.map((item, index) => (
                  <div className="row border-top  py-3 flex-row">
                    <span className="col fs-sm-5 fs-6 text-dark ">
                      {item.subscriptionPlanName}
                    </span>
                    <span className="col fs-sm-5 fs-6 text-dark ">
                      {moment(item.startDate).format("DD-MM-YYYY")} - 
                      {moment(item.endDate).format("DD-MM-YYYY")}
                    </span>
                    <span className="col fs-sm-5 fs-6 text-dark ">
                      {item.price}
                    </span>
                    <span className="col fs-sm-5 fs-6 text-dark ">
                      {item.otherDetails != null ? item.otherDetails : "-" }
                    </span>
                    <span className="col fs-sm-5 fs-6 text-dark ">
                    {isSubPlanRenewal && (
                      
                    <div className="form-check form-check-solid form-check-custom form-switch" >
                     <input
                         type="checkbox"
                         className="form-check-input w-sm-40px h-sm-23px w-35px h-25px cursor-pointer"
                         id="googleswitch"
                         name={`isRenewal${index}`}
                         onChange={() => { }}
                         onClick={(e) => {
                          e.stopPropagation();
                          setIsSubPlanRenewal((renewal:any) =>
                            renewal.map((item: any, i: any) =>
                              i == index ? !item : item
                            )
                          );// Dispatch the action with a callback
                         dispatch(updateRenewalReminder(!isSubPlanRenewal[index], item.id, handleUpdateSubRenewalReminder,index));
                         }}
                         checked={isSubPlanRenewal[index]}
                       />
                    </div>
                  )}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <AlertModal
              alertType=""
              titleClass="head3 m-0"
              descClass="text5 m-0"
              align="start p-0"
              alertTitle="Delete plan?"
              alertBody="This plan will be deleted"
              cancelBtn="Cancel"
              confirmBtn="Ok"
              cancelFun={() => setIsAlert(false)}
              confirmFun={() => handleDelete()}
              show={isAlert}
              onHide={() => setIsAlert(false)}
            />
            <AlertModal
              alertType=""
              titleClass="head3 m-0"
              descClass="text5 m-0"
              align="start p-0"
              alertTitle="Cancel plan?"
              alertBody="This plan will be Canceled"
              cancelBtn="No"
              confirmBtn="Yes"
              cancelFun={() => setIsCancelAlert(false)}
              confirmFun={() => handleCancel()}
              show={isCancelAlert}
              onHide={() => setIsCancelAlert(false)}
            />
          </div>
        </div>
      </div>
      <CanvasModal
        cancelFun={() => setModalData(null)}
        cancelBtn="Close"
        show={modalData !== null}
        onHide={() => setModalData(null)}
        isButtons={false}
        scrollable={true}
        dialogClassName="modal-xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="modal-title h4">
              {modalData && `${modalData?.brandInformation?.companyName} `}
            </div>
            <div
              className="position-absolute"
              style={{ top: "16px", right: "50px" }}
            >
              {modalData && (
                <PDFDownloadLink
                  document={<InvoicePDF data={modalData} />}
                  fileName={`${capitalizeFirstLetter(
                    modalData.invoiceType
                  )}.pdf`}
                >
                  {({ blob, url, loading, error }) => {
                    return (
                      <span
                        className="btn btn-light-success btn-sm"
                        title="Download"
                      >
                        Download {capitalizeFirstLetter(modalData.invoiceType)}
                      </span>
                    );
                  }}
                </PDFDownloadLink>
              )}
            </div>
          </Modal.Title>
        </Modal.Header>
        {modalData !== null && (
          <PDFViewer showToolbar={false} height={900} style={{ width: "100%" }}>
            <InvoicePDF data={modalData} />
          </PDFViewer>
        )}
      </CanvasModal>
    </div>
  );
};
