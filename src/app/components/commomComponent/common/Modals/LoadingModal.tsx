import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";

import Loader from "../Loader";

interface props {
  show: boolean;
  loadingText: string;
}
const LoadingModal = ({ show, loadingText }: props) => {
  return (
    <CanvasModal
      show={show}
      onHide={() => {}}
      isButtons={false}
      contentClassName="w-auto justify-content-center m-auto"
    >
      <div className="card d-flex  align-items-center flex-column gap-5 h-md-300px w-md-300px w-250px h-250px ">
        <span className="fs-2 fw-semibold text-muted mb-lg-10 mb-8  mt-10">
          {loadingText}
        </span>
        <div className="mt-5">
          <Loader />
        </div>
      </div>
    </CanvasModal>
  );
};

export default LoadingModal;
