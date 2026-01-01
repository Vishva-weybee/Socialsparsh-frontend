import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import SocialAccount from "@src/app/components/commomComponent/common/SocialAccount";
import { CANCEL, DELETING } from "@src/app/helpers/GlobalConstants";
import { getAccNameById } from "@src/app/helpers/helperFunction";
import { useAppDispatch } from "@src/app/hooks/hook";
import { deleteConnectedAccountService } from "@src/app/reducers/socialReducers/connectAccount/connectAccountService";
import { useState } from "react";
import { AxiosError, AxiosResponse } from "axios";
import {
  showToastErrorMessage,
  showToastSuccessMessage,
} from "../../../card/helper";

interface props {
  setShowEdit: Function;
}
type IAccounts = {
  id: string | number;
  socialPlatformId: string | number;
};

function DeleteMediaAccount({ setShowEdit }: props) {
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [selectedAcc, setSelectedAcc] = useState<IAccounts>();

  const onHide = () => setShowModal(false);
  const onDelete = (item: IAccounts) => {
    setSelectedAcc(item);
    setShowModal(true);
  };

  const onDeleteConfirm = () => {
    setDeleting(true);
    deleteConnectedAccountService(
      selectedAcc?.id!,
      selectedAcc?.socialPlatformId!
    )
      .then((res: AxiosResponse) => {
        setShowModal(false);
        setShowEdit(false);
        setDeleting(false);
        showToastSuccessMessage("Account Deleted");
      })
      .catch((err: AxiosError) => {
        setDeleting(false);
        setShowModal(false);
        setShowEdit(false);
        showToastErrorMessage(
          err.response?.data?.message || err.response?.data?.error?.errorMessage
        );
      });
  };

  return (
    <>
      <div className="card-body">
        <SocialAccount deletable onDeleteFunc={onDelete} />
        <AlertModal
          alertType=""
          alertTitle="Delete Account"
          alertBody={`Do you want to permanently delete this account - ${getAccNameById(
            selectedAcc
          )} ?`}
          isDelete
          show={showModal}
          onHide={onHide}
          confirmBtn={deleting ? DELETING : "Delete"}
          confirmFun={onDeleteConfirm}
          cancelBtn={CANCEL}
          cancelFun={onHide}
          titleClass="head3 m-0"
          descClass="text5 m-0"
          align="start p-0"
        />
      </div>

      <div className="card-footer d-flex justify-content-end p-4">
        <button
          className="btn btn-light"
          type="button"
          onClick={() => setShowEdit(false)}
        >
          <span> {CANCEL}</span>
        </button>
      </div>
    </>
  );
}

export default DeleteMediaAccount;
