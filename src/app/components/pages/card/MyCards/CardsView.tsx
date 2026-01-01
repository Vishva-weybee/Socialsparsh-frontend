import { Fragment, lazy, useState } from "react";
import { useNavigate } from "react-router";
import { KTSVG } from "../../../../../_metronic/helpers";
import { COPY_CARD, EDIT_CARD, LEADS } from "../../../../helpers/RoutesConstant";
import { replaceImage } from "../../../../helpers/helperFunction";
import {
  adminRelativePath,
  cardRelativePath,
} from "../../../../helpers/relativePath";
const GetUrlForPdf = lazy(() => import("../PDFComponents/GeneratePDF"));
import moment from "moment";
import { Link } from "react-router-dom";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import {
  deleteCardByUser,
  viewCardData,
} from "@src/app/reducers/cardReducers/cardAction";
import { GetCardLink } from "../LinkComponents/GetCardLink";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import { useAppDispatch } from "@src/app/hooks/hook";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import LoadingBtn from "@src/app/components/commomComponent/common/LoadingBtn";
import { CardLog } from "@src/app/services/admin/card";
import { QrCodeNew } from "../QrCodeComponents/QrCodeNew";
import { createCardLink } from "../helper";

interface Props {
  card: CardLog;
}

export const CardsView: React.FC<Props> = ({ card }) => {
  const isAdmin = localStorage.getItem("role") === "Admin";
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [qrOpen, setQrOpen] = useState(false);
  const [isLink, setIsLink] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { searchObj } = useSearchObj();
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const cancelAlert: any = () => {
    setIsAlertVisible(false);
    setIsDeleting(false);
  };
  const confirmAlert = async () => {
    if (isAlertVisible) {
      setIsDeleting(true);
      dispatch(
        deleteCardByUser(card.id, () => {
          setIsDeleting(false);
          setIsAlertVisible(false);
          dispatch(viewCardData({ ...searchObj }));
        })
      );
    }
  };
  return (
    <Fragment>
      <AlertModal
        alertType=""
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        alertTitle="Delete card?"
        alertBody="This card will be deleted."
        cancelBtn="Cancel"
        confirmBtn={isDeleting ? <LoadingBtn name="Deleting" /> : "Delete"}
        disabled={isDeleting}
        cancelFun={cancelAlert}
        confirmFun={confirmAlert}
        show={isAlertVisible}
        onHide={cancelAlert}
        isDelete
      />
      <CanvasModal
        show={qrOpen}
        onHide={() => setQrOpen(false)}
        isButtons={false}
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            <div className="d-flex align-items-center">
              <span className="head4">{`${card.cardName}'s Business Card`}</span>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          <QrCodeNew
            qrCodeData={{ htmlUrl: card.htmlURL, logoUrl: card.logoURL }}
            qrCodename={createCardLink(`${card.cardName} ${card.companyName}`)}
            colorCode={card?.colorCode}
          />
          {/* <QrCode
            qrCodeData={{ htmlUrl: card.htmlURL, logoUrl: card.logoURL }}
            cardName={card.cardName}
            qrCodename={createCardLink(`${card.cardName} ${card.companyName}`)}
            // qrColor={isQr.qrColor}
          /> */}
        </Modal.Body>
      </CanvasModal>
      <CanvasModal
        show={isLink}
        onHide={() => setIsLink(false)}
        isButtons={false}
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            <div className="d-flex align-items-start flex-column">
              <span className="head4">{`${card.cardName}' Business Card`}</span>
              <span className="fs-6 fw-semibold text-muted">
                Copy the link of your Digital Visiting Card
              </span>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          <GetCardLink htmlLink={card.htmlURL} />
        </Modal.Body>
      </CanvasModal>

      <div
        className={`card card-xl-stretch bgi-no-repeat overflow-hidden border`}
      >
        <div
          className={`card-body d-flex flex-column`}
          style={{
            borderBottom: `5px solid ${card?.colorCode}`,
          }}
        >
          <div className="d-flex justify-content-between flex-column my-lg-0 my-2 pr-3">
            {/* <div> */}
            <p className="card-title d-flex justify-content-between fw-bold text-white fs-2 text-dark mt-0 mb-0">
              {card.cardName}
              
              {(!isAdmin && card.parentCardId == null) && (
              <div className="">
              <a className="btn btn-sm btn-primary p-2 d-flex justify-content-center align-items-center"
                onClick={() =>
                  isAdmin
                    ? navigate(adminRelativePath(`manage/card/${card.id}`))
                    : navigate(cardRelativePath(`${COPY_CARD}${card.id}`))
                }
                title="Copy"
              >
               <i className="fa-regular fa-copy fs-7 p-0"></i>
               
              </a>
            </div>
            )}

            </p>
            
            {!card?.phoneNumber ? (
              <span className="text-muted " style={{visibility:'hidden'}}>---</span>
            ):(
              <span className="text-muted">{card?.phoneNumber}</span>
            )}
            
            {/* </div> */}
            {/* <div className="d-flex justify-content-start align-items-center my-2 gap-2 ">
              {card.socialMediaLinks.length > 0 ? (
                card.socialMediaLinks.map((platform: any, i: number) => {
                  return (
                    <a
                      key={i}
                      href={
                        getCorrectLinkUrl(platform.link) ? platform.link : "#"
                      }
                      target={platform.link ? "_blank" : ""}
                      className="d-flex align-items-center"
                    >
                      <img
                        src={`${getCorrectSocialIconImg(platform.type)}`}
                        className="h-20px"
                      />
                    </a>
                  );
                })
              ) : (
                <div className="h-20px"></div>
              )}
            </div> */}
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <div
              className={`card-rounded d-flex justify-content-between  align-items-center`}
            >
              <Link
                to={
                  isAdmin
                    ? adminRelativePath(`manage/card/${LEADS}/${card.id}`)
                    : cardRelativePath(`${LEADS}/${card.id}`)
                }
                className="cursor-pointer"
              >
                <div className="d-flex justify-content-start align-items-center pt-0">
                  <KTSVG
                    path="/media/icons/duotune/general/gen002.svg"
                    className="svg-icon-dark svg-icon-2hx me-5"
                  />
                  <div className="d-flex flex-column">
                    <div className="text-white fw-bold fs-1 text-dark">
                      {card?.visitorCount || 0}
                    </div>
                    <div className="text-white fw-semibold fs-6 text-dark">
                      Visitors
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <span className="symbol symbol-100px">
              <img
                className="align-self-center object-fit-contain"
                src={`${card.logoURL}?${new Date().getTime()}`}
                onError={(err: any) => replaceImage(err)}
              />
            </span>
          </div>

          <div className="d-flex gap-5 pt-5">
            <div className="w-20">
              <a
                className="bg-light-primary rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
                onClick={() =>
                  isAdmin
                    ? navigate(adminRelativePath(`manage/card/${card.id}`))
                    : navigate(cardRelativePath(`${EDIT_CARD}${card.id}`))
                }
                title="Edit"
              >
                <KTSVG
                  path={`/media/icons/duotune/art/art005.svg`}
                  className="svg-icon-3 text-primary"
                />
                <span className="text-primary fw-semibold fs-7 mt-1">Edit</span>
              </a>
            </div>
           
            <div className="w-20">
              <a
                className="bg-light-warning rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
                onClick={() => setQrOpen(true)}
                title="QR"
              >
                <KTSVG
                  path="/media/icons/duotune/general/gen025.svg"
                  className="svg-icon-3 text-warning"
                />
                <span className="text-warning fw-semibold fs-7 mt-1">QR</span>
              </a>
            </div>
            <div className="w-20">
              <a
                className="bg-light-info rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
                onClick={() => setIsLink(true)}
                title="Link"
              >
                <KTSVG
                  path="/media/icons/duotune/communication/com008.svg"
                  className="svg-icon-3 text-info"
                />
                <span className="text-info fw-semibold fs-7 mt-1 ">Link</span>
              </a>
            </div>
            <div className="w-20">
              <GetUrlForPdf id={card.id}/>
            </div>
            <div className="w-20">
              <a
                className="bg-light-danger rounded-2 cursor-pointer p-3 d-flex flex-column border border-hover border-gray-300"
                onClick={() => setIsAlertVisible(true)}
                title="Delete"
              >
                <KTSVG
                  path="/media/icons/duotune/maps/map004.svg"
                  className="svg-icon-3 text-danger"
                />
                <span className="fw-semibold text-danger fs-7 mt-1">
                  Delete
                </span>
              </a>
            </div>
          </div>

          {isAdmin && (
            <div>
              <h4 className="fw-normal mt-5">{`${card.companyName}`}</h4>
              <span className="fw-normal">
                {`${moment(card.createdDate).format("DD-MM-yyy HH:mm:ss A")}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
};
