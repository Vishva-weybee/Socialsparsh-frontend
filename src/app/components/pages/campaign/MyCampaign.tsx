import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import {
  deleteCampaignByIdAction,
  getAllCampaignAction,
} from "@src/app/reducers/campaignReducers/campaignAction";
import { useEffect, useState } from "react";
import { Title } from "../../commomComponent/common/Title";
import { useNavigate } from "react-router";
import { campaignRelativePath } from "@src/app/helpers/relativePath";
import {
  CAMPAIGN_VISITORS,
  CREATE_CAMPAIGN,
} from "@src/app/helpers/RoutesConstant";
import { KTSVG } from "@src/_metronic/helpers";
import Loader from "../../commomComponent/common/Loader";
import ErrorMessage from "@src/app/helpers/ErrorMessage";
import { NoDataFound } from "../../commomComponent/common/NoDataFound";
import Pagination from "../../commomComponent/common/Pagination";
import {
  CANCEL,
  ITEMS_PER_PAGE_CAMPAIGN,
} from "@src/app/helpers/GlobalConstants";
import { CampaignCard } from "./CampaignCard";
import { CanvasModal } from "../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import QrCode from "../card/QrCodeComponents/QrCode";
import { GetCardLink } from "../card/LinkComponents/GetCardLink";
import AlertModal from "../../commomComponent/common/Modals/AlertModal";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { QrCodeNew } from "../card/QrCodeComponents/QrCodeNew";

export const MyCampaign = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { allCampLoading, allCampData, allCampError } = useAppSelector(
    (state: any) => state.campaignReducer
  );
  const [deleting, setDeleting] = useState<boolean>(false);

  const [isEditable, setIsEditable] = useState<boolean>(true);

  const { searchObj } = useSearchObj();

  const [qr, setQr] = useState<{
    isOpen: boolean;
    qrCodeData: any;
    qrCodename: string;
  }>({
    isOpen: false,
    qrCodeData: "",
    qrCodename: "",
  });
  const handleQrCode = (url: string, qrCodename: string) => {
    setQr({
      isOpen: true,
      qrCodeData: { htmlUrl: url },
      qrCodename: qrCodename,
    });
  };

  const [link, setLink] = useState<{
    isOpen: boolean;
    link: string;
    name: string;
  }>({
    isOpen: false,
    link: "",
    name: "",
  });
  const handleLinks = (link: string, name: string) => {
    setLink({ isOpen: true, link: link, name: name });
  };

  const [isDelete, setIsDelete] = useState<{
    isOpen: boolean;
    id: string | number;
  }>({ isOpen: false, id: 0 });
  const cancelDelete = () => {
    setIsDelete({ isOpen: false, id: 0 });
  };
  const confirmDelete = async () => {
    if (isDelete.id) {
      setDeleting(true);
      dispatch(
        deleteCampaignByIdAction(String(isDelete.id), () => {
          setDeleting(false);
          setIsDelete({ isOpen: false, id: 0 });
          dispatch(getAllCampaignAction(searchObj));
        })
      );
    }
  };
  const handleDelete = (campId: any) => {
    setIsDelete({ isOpen: true, id: campId });
  };

  useEffect(() => {
    if (searchObj) dispatch(getAllCampaignAction(searchObj));
  }, [searchObj]);


  if (allCampLoading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="my-bot app-container container-xxl">
      <Title
        titleName="My Campaigns"
        breadcrumbClass="d-none"
        backbtnClass="d-none"
      >
        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate(campaignRelativePath(CREATE_CAMPAIGN))}
        >
          <KTSVG
            path="/media/icons/duotune/arrows/arr075.svg"
            className="svg-icon-2"
          />
          Create New Campaign
        </button>
      </Title>
      {allCampError ? (
        <ErrorMessage err={allCampError} />
      ) : allCampData?.data?.records?.length == 0 ? (
        <NoDataFound dataName={"Campaigns"} />
      ) : (
        <>
          <div className="row">
            {allCampData?.data?.records?.map((campaign: any, index: number) => (
              <div className="col-xl-4 col-md-6 mb-6" key={index}>
                <CampaignCard
                  campaign={campaign}
                  handleQrCode={handleQrCode}
                  handleLink={handleLinks}
                  handleDelete={handleDelete}
                  setIsEditable={setIsEditable}
                />
              </div>
            ))}
          </div>
          <Pagination
            total_Record_Count={allCampData?.data?.total_Record_Count}
            itemsPerPage={ITEMS_PER_PAGE_CAMPAIGN}
          />
        </>
      )}

      {/* Can not edit alert modal */}
      <AlertModal
        alertTitle="You can not edit this campaign"
        alertType=""
        alertBody="This Campaign is already having visitors. So you can not change or update this campaign."
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        show={!isEditable}
        onHide={() => setIsEditable(true)}
        confirmBtn={"Ok"}
        confirmFun={() => setIsEditable(true)}
        // cancelBtn={CANCEL}
        // cancelFun={() => {}}
      />

      {/* Delete Alert Modal */}
      <AlertModal
        alertType=""
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        alertTitle="Delete Campaign?"
        alertBody="This campaign will be deleted."
        cancelBtn="Cancel"
        confirmBtn={deleting ? "Deleting..." : "Delete"}
        cancelFun={cancelDelete}
        confirmFun={confirmDelete}
        show={isDelete.isOpen}
        onHide={cancelDelete}
        isDelete
      />

      {/* QR Code Modal */}
      <CanvasModal
        show={qr.isOpen}
        onHide={() => setQr({ ...qr, isOpen: false })}
        isButtons={false}
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            <div className="d-flex align-items-center">
              <span className="head4">{qr.qrCodename}</span>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          <QrCodeNew
            qrCodename={qr.qrCodename}
            qrCodeData={qr.qrCodeData}
            colorCode={"#000000"}
          />
          {/* <QrCode
            qrCodeData={qr.qrCodeData}
            cardName=""
            qrCodename={qr.qrCodename}
          /> */}
        </Modal.Body>
      </CanvasModal>

      {/* Link Modal */}
      <CanvasModal
        show={link.isOpen}
        onHide={() => setLink({ ...link, isOpen: false })}
        isButtons={false}
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            <div className="d-flex align-items-start flex-column">
              <span className="head4">{link.name}</span>
              <span className="fs-6 fw-semibold text-muted">
                Copy the link of your Campaign
              </span>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          <GetCardLink
            htmlLink={`${import.meta.env.VITE_REACT_APP_CAMPAIGN_URL}${
              link.link
            }`}
          />
        </Modal.Body>
      </CanvasModal>
    </div>
  );
};
