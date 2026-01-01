import { FC, useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import {
  getTextColor,
  replaceImage,
  replaceImageColor,
  searchparam,
} from "../../../../../helpers/helperFunction";
import {
  getFramesWithPagination,
  getFramesbyUserId,
  setDefaultFrameAction,
} from "../../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";
import Loader from "../../../../commomComponent/common/Loader";
import { Modal, ModalBody } from "react-bootstrap";
import axios from "axios";
import {
  SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT,
  SOCIAL_GET_MORE_FRAME,
} from "../../../../../helpers/config";
import { Title } from "../../../../commomComponent/common/Title";
import { NoDataFound } from "../../../../commomComponent/common/NoDataFound";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import { deleteFrameByID } from "@src/app/services/user/frame";
import { KTSVG } from "@src/_metronic/helpers";
import { CanvasModal } from "../../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { ITEMS_PER_PAGE_FRAME } from "@src/app/helpers/GlobalConstants";
import { DELETING } from "@src/app/helpers/GlobalConstants";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import LoadingBtn from "@src/app/components/commomComponent/common/LoadingBtn";
import { Link, useNavigate } from "react-router-dom";
import { adminRelativePath, socialRelativePath } from "@src/app/helpers/relativePath";
import { SOCIAL_ADD_TEMPLATE_LAYOUT, SOCIAL_CREATE_FRAMES } from "@src/app/helpers/RoutesConstant";
import { getBrandInfoAction } from "@src/app/reducers/onBoardingReducers/onboardingAction";
import FramePreview from "../../../admin/frame/FramePreview";
import { getFont } from "@src/app/reducers/socialReducers/template/templateAction";

interface Props {
  framesData: any;
  getAllFrames: any;
  userIdData: any;
  framesLoading: any;
  setDefaultFrame: Function;
  getFrames: Function;
  getBrandInfo: Function;
  brandInfo: any;
  loading: boolean;
  fontListData: any;
  getFontDispatch: Function;
}

const MyFrameListing: FC<Props> = ({
  framesData,
  framesLoading,
  setDefaultFrame,
  getFrames,
  getBrandInfo,
  brandInfo,
  loading,
  fontListData,
  getFontDispatch,
}) => {
  const [frameImg, setFrameImg] = useState<any>();

  const [selected, setSelected] = useState<number | null>(null);
  const [getFrameImg, setGetFrameImg] = useState<any>();
  const [moreFrameLoading, setMoreFrameLoading] = useState(false);
  const [addingMoreFrame, setAddingMoreFrame] = useState(false);
  const [show, setShow] = useState(false);
  const [moreFrames, setMoreFrames] = useState<any>([]);
  const divRef = useRef<HTMLDivElement | null>(null);
  const [deletingFrame, setDeletingFrame] = useState(false);
  const [previewFrame, setPreviewFrame] = useState({
    show: false,
    frameImg: "",
    frameId: 0,
  });

  const { searchObj } = useSearchObj();
  const navigate = useNavigate();

  useEffect(() => {
    if (searchObj) {
      getFrames(searchObj);
    }
  }, [searchObj]);

  useEffect(() => {
    getBrandInfo();
    getFontDispatch();
  }, [])

  useEffect(() => {
    setMoreFrameLoading(true);
    show &&
      axios
        .get(SOCIAL_GET_MORE_FRAME)
        .then(async(res) =>{
          const updatedFrames = await Promise.all(res?.data?.data.map(async(frame: any) => {
            return {
              ...frame,
              frameLayout: {
                address: { ...frame?.frameLayout?.address, 
                  value: `${brandInfo?.data?.address1 || ''} ${brandInfo?.data?.address2 || ''} ${brandInfo?.data?.address3 || ''}`.trim(),
                  color : getTextColor(frame?.frameLayout?.address.color, frame?.isDefault, brandInfo?.data?.brandColor) || ''
                },
                website: { ...frame?.frameLayout?.website, value: brandInfo?.data?.website || '', 
                  color : getTextColor(frame?.frameLayout?.website.color, frame?.isDefault, brandInfo?.data?.brandColor) || ''},
                mobileNumber: {...frame?.frameLayout?.mobileNumber,value: brandInfo?.data?.mobileNumber || '',
                  color : getTextColor(frame?.frameLayout?.mobileNumber.color, frame?.isDefault, brandInfo?.data?.brandColor) || ''},
                email: {...frame?.frameLayout?.email,value: brandInfo?.data?.email || '',
                  color : getTextColor(frame?.frameLayout?.email.color, frame?.isDefault, brandInfo?.data?.brandColor) || ''},
                companyName: {...frame?.frameLayout?.companyName,value: brandInfo?.data?.companyName || '', 
                  color : getTextColor(frame?.frameLayout?.companyName.color, frame?.isDefault, brandInfo?.data?.brandColor) || ''},
                logo: {...frame?.frameLayout?.logo,value: brandInfo?.data?.companyLogo || '',},
              },
              publicFrameImageURL : (frame?.isDefault && brandInfo?.data?.brandColor) ? await replaceImageColor(frame?.publicFrameImageURL, brandInfo?.data?.brandColor) : frame?.publicFrameImageURL,
            };
          }))
          setMoreFrames(updatedFrames);
        }
        )
        .finally(() => setMoreFrameLoading(false));
  }, [show]);

  const handleSelectDefault = (frameId: number) => {
    setDefaultFrame(frameId, () => getFrames(searchObj, setFrameImg));
    setPreviewFrame({ show: false, frameImg: "", frameId: 0 });
  };

  if (framesLoading) return <Loader fullScreen />;

  return (
    <div className="container-xxl app-container">
      <Title titleName="Frames" backbtnClass="d-none">
        <div className="d-flex justify-content-center gap-3 gap-lg-5 ">
          <button
            onClick={() => setShow(true)}
            className="btn btn-sm btn-primary btn-sm"
          >
            Get New Frame
          </button>
          <button
            onClick={() => navigate(socialRelativePath(SOCIAL_CREATE_FRAMES))}
            className="btn btn-sm btn-primary btn-sm"
          >
            Create Frame
          </button>
        </div>
      </Title>
      <div>
        {framesData?.records?.length === 0 && <NoDataFound dataName="Frames" />}
        {!framesLoading && framesData?.records?.length > 0 && (
          <>
            <div className="row g-5 g-xl-8">
              {framesData?.records?.map((frames: any, index: any) => {
                return (
                  <div
                    className="col-xl-3 col-md-4 col-sm-4 col-6"
                    key={frames.id}
                  >
                    <div
                      className="card card-flush"
                      onClick={() =>
                        setPreviewFrame({
                          show: true,
                          frameImg: frames.framePath,
                          frameId: frames.frameId,
                        })
                      }
                    >
                      <div
                        className={`p-sm-3 p-2 border  rounded-3 cursor-pointer shadow-sm ${
                          frames.isDefaultFrame
                            ? "border-primary border-1"
                            : " border-2 border-gray-300 border-hover"
                        }`}
                      >
                        <div className="d-flex flex-column  justify-content-between"></div>
                        <div className="">
                          <img
                            src={frames.framePath}
                            alt="yourimage"
                            className="fit-image-edit border"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Pagination
              total_Record_Count={framesData?.total_Record_Count}
              itemsPerPage={ITEMS_PER_PAGE_FRAME}
              parentClassName="py-8"
            />
          </>
        )}
      </div>

      {/* Frame Preview Modal  */}
      <CanvasModal
        onHide={() =>
          setPreviewFrame({ show: false, frameImg: "", frameId: 0 })
        }
        show={previewFrame.show}
        children={
          <ModalBody>
            <div className="h-sm-100 d-flex flex-column justify-content-between align-items-center frame-preview-wrapper">
              <div
                className={`border border-gray-200 border-1 h-100`}
                id="frame-preview-img"
              >
                <img
                  className="w-100  object-fit-cover"
                  src={previewFrame?.frameImg}
                  alt="frame"
                />
              </div>
            </div>
            <div className="d-flex flex-center pt-7">
              <button
                onClick={() => handleSelectDefault(previewFrame.frameId)}
                className="btn btn-sm btn-primary d-block btn-sm me-4"
              >
                Set as Default
              </button>
              <button
                onClick={() => {
                  setSelected(previewFrame.frameId);
                  setPreviewFrame({ ...previewFrame, show: false });
                }}
                className="btn btn-sm btn-danger d-block btn-sm"
              >
                Delete Frame
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                setPreviewFrame({ show: false, frameImg: "", frameId: 0 })
              }
              className="position-absolute btn btn-icon"
              style={{ top: "5px", right: "5px" }}
            >
              <KTSVG
                path="/media/icons/duotune/general/gen040.svg"
                className={`svg-icon-muted svg-icon-2hx`}
              />
            </button>
          </ModalBody>
        }
        isButtons={false}
      />

      {/* Delete Alert Modal  */}
      <AlertModal
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        alertType=""
        alertTitle="Delete frame?"
        alertBody="This frame will be removed from your collection."
        cancelBtn="Cancel"
        confirmBtn={deletingFrame ? DELETING : "Delete"}
        cancelFun={() => setSelected(null)}
        confirmFun={() => {
          setDeletingFrame(true);
          selected &&
            deleteFrameByID(previewFrame.frameId).then((res) => {
              setDeletingFrame(false);
              if (res.data.success === true) {
                setSelected(null);
                getFrames(searchObj, setFrameImg);
              }
            });
        }}
        show={selected !== null}
        onHide={() => setSelected(null)}
      />

      {/* Get More Frames Modal */}
      <Modal show={show} size="xl" scrollable onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Get More Frames</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container">
            <div className="d-flex justify-content-center">
              {moreFrameLoading && <Loader />}
            </div>
            <div
              className="row overflow-auto bg-white rounded px-2 py-5"
              id="frame-listing"
            >
              {!moreFrameLoading && moreFrames?.length === 0 ? (
                <div>No new frames found at the moment</div>
              ) : (
                (!moreFrameLoading && moreFrames?.map((frames: any, index: any) => {
                  return (
                    <label
                      className="col-xl-4 col-lg-4 col-md-4 col-6 cursor-pointer mb-4"
                      key={index}
                    >
                      <div
                        key={index}
                        ref={divRef}
                        onClick={() => setGetFrameImg(frames)}
                        className={`border ${frames === getFrameImg
                            ? "border-primary"
                            : "border-gray-300"
                        }`}
                      >
                        <FramePreview
                          userFrameData={frames.frameLayout}
                          uploadFile={frames.publicFrameImageURL}
                          fontListData={fontListData}
                          width={divRef?.current?.getBoundingClientRect().width && divRef?.current?.getBoundingClientRect().width-2}
                          height={divRef?.current?.getBoundingClientRect().width && divRef?.current?.getBoundingClientRect().width-2}
                        />
                      </div>
                    </label>
                  );
                }))
              )}
            </div>
          </div>
        </Modal.Body>
        {moreFrames?.length > 0 && (
          <Modal.Footer>
            <button
              onClick={async () => {
                setAddingMoreFrame(true);
                axios
                  .post(
                    SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT +
                      "/AddMoreFrame/" +
                      getFrameImg.id
                  )
                  .then((res) => {
                    if (res.data.success === true) {
                      setShow(false);
                      getFrames(searchObj);
                    }
                  })
                  .finally(() => setAddingMoreFrame(false));
              }}
              className="btn btn-primary"
              disabled={getFrameImg === undefined || addingMoreFrame}
            >
              {addingMoreFrame ? (
                <>
                  <LoadingBtn name="Adding" />
                  {/* Adding{" "}
                  <span className="spinner-border spinner-border-sm align-middle ms-2"></span> */}
                </>
              ) : (
                "Add"
              )}
            </button>
          </Modal.Footer>
        )}
      </Modal>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    framesLoading: state.framesWithPaginationReducer.loading,
    framesData: state.framesWithPaginationReducer.frames.data,
    userIdData: state.loginDetailsReducer.data,
    fontListData: state.fontFamilyReducer,
    brandInfo: state.addBrandInfoReducer.res,
    loading: state.addBrandInfoReducer.loading,
    error: state.addBrandInfoReducer.error,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllFrames: (id: any, callback?: Function) =>
      dispatch(getFramesbyUserId(callback)),
    setDefaultFrame: (frameId: number, callback?: Function) =>
      dispatch(setDefaultFrameAction(frameId, callback)),

    getFrames: (searchObj: searchparam, callback?: Function) =>
      dispatch(getFramesWithPagination(searchObj, callback)),
    getBrandInfo: (id: any) => dispatch(getBrandInfoAction(id && id)),
    getFontDispatch: () => dispatch(getFont()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MyFrameListing);
