import React from "react";
import Modal from "react-bootstrap/Modal";
import "@app/components/commomComponent/common/Modals/modals.scss";
import { DELETING } from "@src/app/helpers/GlobalConstants";
export interface Props {
  alertType: "success" | "error" | "alert" | "";
  alertTitle: string;
  alertBody: string;
  cancelBtn?: string;
  confirmBtn?: any;
  deleteBtn?: any;
  cancelFun?: Function;
  confirmFun?: Function;
  deleteFun?: Function;
  show: boolean;
  onHide: Function;
  titleClass?: string;
  descClass?: string;
  align?: string;
  isDelete?: Boolean;
  disabled?: boolean;
}

const AlertModal: React.FC<Props> = (props: any) => {
  const {
    alertType,
    alertTitle,
    alertBody,
    cancelBtn,
    confirmFun,
    titleClass,
    descClass,
    align,
    isDelete,
    disabled = false,
    ...rest
  } = props;

  return (
    <Modal
      {...rest}
      aria-labelledby="contained-modal-title-vcenter"
      centered
      data-toggle="modal"
      backdrop="static"
      keyboard={false}
    >
      <div className="c-modal-container">
        <div className="f-modal-alert">
          {props.alertType === "success" ? (
            <div className="f-modal-icon f-modal-success animate">
              <span className="f-modal-line f-modal-tip animateSuccessTip"></span>
              <span className="f-modal-line f-modal-long animateSuccessLong"></span>
              <div className="f-modal-placeholder"></div>
              <div className="f-modal-fix"></div>
            </div>
          ) : props.alertType === "error" ? (
            <div className="f-modal-icon f-modal-error animate">
              <span className="f-modal-x-mark">
                <span className="f-modal-line f-modal-left animateXLeft"></span>
                <span className="f-modal-line f-modal-right animateXRight"></span>
              </span>
              <div className="f-modal-placeholder"></div>
              <div className="f-modal-fix"></div>
            </div>
          ) : (
            props.alertType === "alert" && (
              <div className="f-modal-icon f-modal-warning scaleWarning">
                <span className="f-modal-body pulseWarningIns"></span>
                <span className="f-modal-dot pulseWarningIns"></span>
              </div>
            )
          )}
        </div>

        {props.alertTitle && (
          <div
            className={`c-title d-flex  align-items-center justify-content-${
              align ? align : "center"
            }`}
          >
            <p className={`${titleClass ? titleClass : "display-6"} `}>
              {props.alertTitle}
            </p>
          </div>
        )}

        <div
          className={`"c-body py-5 h5 d-flex justify-content-${
            align ? align : "center"
          }`}
        >
          <p className={`${descClass ? descClass : ""} `}>{props.alertBody}</p>
        </div>
        <div className="c-footer d-flex justify-content-end align-items-center gap-3">
          {props.cancelBtn && (
            <button
              type="button"
              className={`btn btn-sm  ${
                props.alertType === "alert" || props.alertType === ""
                  ? "btn-light"
                  : "btn-primary"
              }`}
              onClick={() => props.cancelFun()}
            >
              {props.cancelBtn}
            </button>
          )}
          {(props.alertType === "alert" || props.alertType === "") && (
            <button
              type="button"
              className={`btn btn-sm ${
                isDelete ? "btn-danger" : "btn-primary"
              } `}
              onClick={() => props.confirmFun()}
              disabled={disabled}
            >
              {props.confirmBtn}
            </button>
          )}
          {props.deleteBtn && (
            <button
              type="button"
              className={`btn btn-sm  ${props.alertType === "alert" || props.alertType === ""
                  ? "btn-danger"
                  : "btn-primary"
                }`}
              onClick={() => props.deleteFun()}
              disabled={props.deleteBtn === DELETING}
            >
              {props.deleteBtn}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};
export default AlertModal;
