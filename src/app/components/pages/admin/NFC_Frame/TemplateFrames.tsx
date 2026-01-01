import Image from "../../../commomComponent/social/image/Image";
import {
  PLACEHOLDER_IMAGE,
  searchparam,
} from "../../../../helpers/helperFunction";
import { KTSVG } from "../../../../../_metronic/helpers";
import { Title } from "../../../commomComponent/common/Title";
import { Link, useNavigate } from "react-router-dom";
import {
  NFC_ADD_TEMPLATE_LAYOUT,
  NFC_EDIT_TEMPLATE_LAYOUT,
  SOCIAL_ADD_TEMPLATE_LAYOUT,
  SOCIAL_EDIT_TEMPLATE_LAYOUT,
} from "../../../../helpers/RoutesConstant";
import { connect } from "react-redux";
import { FC, Fragment, useEffect, useState } from "react";
import { DeleteNFCFrame, getFrameData, getNFCFrameData } from "../../../../reducers/socialReducers/template/templateAction";
import { adminRelativePath } from "../../../../helpers/relativePath";
import Loader from "../../../commomComponent/common/Loader";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import Search from "@src/app/components/commomComponent/social/search/Search";
import { UsersListSearchComponent } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/SearchComponent";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import AssignFrameToUser from "./AssignFrameToUser";
import UserFrame from "./UserFrame";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import { DELETING } from "@src/app/helpers/GlobalConstants";

type props = {
  getFrameData: Function;
  deleteFrame : Function;
  frameData: any;
  frameDataLoading: any;
  permissions: any;
};

const TemplateFrames: FC<props> = ({
  getFrameData,
  deleteFrame,
  frameData,
  frameDataLoading,
  permissions,
}) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const [showModal, setShowModal] = useState(false);
  const [isBlackAndWhite, setIsBlackAndWhite] = useState(false);
  const [selectedFrame, setSelectedFrame] = useState<any>([]);
  const [deleteBtn, setDeleteBtn] = useState<HTMLElement | any>(<>Delete</>);
  const [isAlert, setIsAlert] = useState({
    isOpen: false,
    id: null,
  });

  const resetState = ()=>{
    setSelectedFrame([]);
    setIsBlackAndWhite(false);
  }

  const cancelAlert = () => {
    setIsAlert({
      isOpen: false,
      id: null,
    });
  };
  const confirmAlert = async() => {
    setDeleteBtn(DELETING);
    await deleteFrame(isAlert.id);
    setIsAlert({
      isOpen: false,
      id: null,
    });
    setDeleteBtn(<>Delete</>);
    getFrameData(searchObj);
  };

  const onHide = () => setShowModal(false);
  const navigate = useNavigate();

  useEffect(() => {
    getFrameData(searchObj);
  }, [searchObj]);

  const handleSearch = (e: any) => {
    setSearchParams({
      ...searchObj,
      PageNumber: "1",
      Search: e,
    });
  };

  const onAssign = (id: number) => {
    setSelectedFrame([id]);
    setShowModal(true);
  };

  const handleSelectedNFCFrame = (id: number) => {
    setSelectedFrame((prev: any) => {
      if (prev.includes(id)) {
        return prev.filter((item: any) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  }

  return (
    <div>
      <Title titleName="NFC Frames" backbtnClass="d-none">
        <div className="d-flex justify-content-end align-items-center gap-3">
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => {
              setIsBlackAndWhite(false)
              setShowModal(true)
            }}
            disabled={selectedFrame.length !== 2}
          >
            Download NFC
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => {
              setIsBlackAndWhite(true)
              setShowModal(true)
            }}
            disabled={selectedFrame.length !== 2}
          >
            Download BW NFC
          </button>
          <Search
            searchValue={searchParams.get("Search")}
            handleSearchData={handleSearch}
          />
        </div>
      </Title>
      <div className="card card-body">
        {frameDataLoading && <Loader />}
        {!frameDataLoading && (
          <div className="NFC-template-frames">
            {permissions?.roleName === "Admin" && (
              <div className="p-2 ">
                <div className="p-2 ">
                <Link
                  to={adminRelativePath(NFC_ADD_TEMPLATE_LAYOUT)}
                  className="border border-2 border-hover border-gray-300 tempalteimages card shadow-sm d-flex justify-content-center align-items-center "
                >
                  <KTSVG
                    path="/media/icons/duotune/arrows/arr075.svg"
                    className="svg-icon-2 m-0 border border-1 border-dashed border-primary rounded btn btn-light-primary p-5"
                  />
                </Link>
              </div>
            </div>
            )}
            {frameData?.records?.map((item: any, index: number) => (
              <Fragment key={index}>
                <div className="p-2 d-flex justify-content-center align-items-center flex-column">

                  <div className="d-flex justify-content-between align-items-center w-100 mb-1 ps-2">
                    <p className="text-dark fw-bold w-100 mb-0">{item.name}</p>
                    {/* <div className="btn btn-sm btn-color-muted text-hover-danger p-0" onClick={(e: any) => setIsAlert({isOpen : true , id : item.id})} title="Delete">
                    <KTSVG
                      path="/media/icons/duotune/general/gen027.svg"
                      className="svg-icon-3"
                    />
                    </div> */}
                  </div>
                  <div onClick={() => handleSelectedNFCFrame(item.id)} className="p-1">
                  <Image
                    path={item.publicFrameImageURL}
                    errorPath={PLACEHOLDER_IMAGE}
                    className={`${selectedFrame.includes(item.id)
                        ? "border-2 border-primary"
                        : "border-2 border-gray-300 border-hover"
                    } border card shadow-sm fit-image-edit`}
                  />
                  </div>
                  <div className="gap-3 d-flex justify-content-center align-items-center">
                    <button
                      className="btn btn-sm btn-primary mt-2"
                      onClick={() =>
                        navigate(
                          `${adminRelativePath(NFC_EDIT_TEMPLATE_LAYOUT)}/${item.id
                          }`
                        )
                      }
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-primary mt-2"
                      onClick={() => onAssign(item.id)}
                      disabled={selectedFrame.length >= 2}
                    >
                      Download
                    </button>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        )}
        <CanvasModal show={showModal} onHide={onHide} isButtons={false}>
          <UserFrame cancelFun={onHide} selectedFrame={selectedFrame} isBlackAndWhite={isBlackAndWhite} resetState={resetState}/>
        </CanvasModal>

        <AlertModal
          alertType=""
          titleClass="head3 m-0"
          descClass="text5 m-0"
          align="start p-0"
          alertTitle="Delete NFC Frame?"
          alertBody="Are You sure you want to delete this NFC Frame?"
          cancelBtn="Cancel"
          confirmBtn={deleteBtn}
          cancelFun={cancelAlert}
          confirmFun={confirmAlert}
          show={isAlert.isOpen}
          onHide={cancelAlert}
          isDelete
        />
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    frameData: state.getNFCframeDataReducer.framesList.data,
    frameDataLoading: state.getNFCframeDataReducer.loading,
    permissions: state.loginDetailsReducer.data.roleAndPermissions,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFrameData: (searchObj: searchparam) => dispatch(getNFCFrameData(searchObj)),
    deleteFrame: (id: number) => dispatch(DeleteNFCFrame(id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TemplateFrames);
