import React from "react";
import Modal from "react-bootstrap/Modal";

export interface Props {
  show: boolean;
  onHide: Function;
  children: React.ReactNode;
  isButtons?: boolean;
  cancelFun?: Function;
  confirmFun?: Function;
  cancelBtn?: string;
  confirmBtn?: string;
  scrollable?: boolean;
  crossBtn?: boolean;
  contentClassName?: string;
  footerAlign?: "start" | "center" | "end";
  isFooterBorder?: boolean;
  dialogClassName?: string;
}

export const CanvasModal: React.FC<Props> = (props: any) => {
  const {
    children,
    isButtons = true,
    cancelBtn = "Cancel",
    confirmBtn = "Save",
    cancelFun,
    confirmFun,
    scrollable,
    crossBtn = false,
    footerAlign = "end",
    isFooterBorder = true,
    dialogClassName,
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
      scrollable={scrollable ? scrollable : false}
      dialogClassName={dialogClassName ? dialogClassName : ""}
      enforceFocus={false}
    >
      {children}
      {isButtons ? (
        <div
          className={`c-footer d-flex justify-content-${footerAlign} align-items-center gap-3 p-5 ${
            isFooterBorder ? "border-top" : ""
          }`}
        >
          {cancelFun && (
            <button
              type="button"
              className={`btn btn-sm btn-light btn-active-light-primary`}
              onClick={() => (cancelFun ? cancelFun() : {})}
            >
              {cancelBtn}
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => (confirmFun ? confirmFun() : {})}
          >
            {confirmBtn}
          </button>
        </div>
      ) : null}
    </Modal>
  );
};
