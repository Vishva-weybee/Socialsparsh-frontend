import Image from "../../../commomComponent/social/image/Image";
import {
  PLACEHOLDER_IMAGE,
  searchparam,
} from "../../../../helpers/helperFunction";
import { KTSVG } from "../../../../../_metronic/helpers";
import { Title } from "../../../commomComponent/common/Title";
import { Link, useNavigate } from "react-router-dom";
import {
  SOCIAL_ADD_TEMPLATE_LAYOUT,
  SOCIAL_EDIT_TEMPLATE_LAYOUT,
} from "../../../../helpers/RoutesConstant";
import { connect } from "react-redux";
import { FC, Fragment, useEffect, useState } from "react";
import { getFrameData } from "../../../../reducers/socialReducers/template/templateAction";
import { adminRelativePath } from "../../../../helpers/relativePath";
import Loader from "../../../commomComponent/common/Loader";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import Search from "@src/app/components/commomComponent/social/search/Search";
import { UsersListSearchComponent } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/SearchComponent";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import AssignFrameToUser from "./AssignFrameToUser";
import UserFrame from "./UserFrame";

type props = {
  getFrameData: Function;
  frameData: any;
  frameDataLoading: any;
  permissions: any;
};

const TemplateFrames: FC<props> = ({
  getFrameData,
  frameData,
  frameDataLoading,
  permissions,
}) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const [showModal, setShowModal] = useState(false);
  const [frameId, setFrameId] = useState(0);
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
    setFrameId(id);
    setShowModal(true);
  };

  return (
    <div>
      <Title titleName="Frames" backbtnClass="d-none">
        <Search
          searchValue={searchParams.get("Search")}
          handleSearchData={handleSearch}
        />
      </Title>
      <div className="card card-body">
        {frameDataLoading && <Loader />}
        {!frameDataLoading && (
          <div className="template-frames ">
            {permissions?.roleName === "Admin" && (
              <div className="p-2 ">
                <div className="p-2 ">
                <Link
                  to={adminRelativePath(SOCIAL_ADD_TEMPLATE_LAYOUT)}
                  className="border border-2 border-hover fit-image-edit border-gray-300 tempalteimages card shadow-sm d-flex justify-content-center align-items-center "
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
                  <Image
                    path={item.publicFrameImageURL}
                    errorPath={PLACEHOLDER_IMAGE}
                    className={`${
                      item.isDefault
                        ? "border-primary"
                        : "border-2 border-gray-300 border-hover"
                    } border tempalteimages card shadow-sm fit-image-edit`}
                  />
                  <div className="gap-3 d-flex justify-content-center align-items-center">
                    <button
                      className="btn btn-sm btn-primary mt-2"
                      onClick={() =>
                        navigate(
                          `${adminRelativePath(SOCIAL_EDIT_TEMPLATE_LAYOUT)}/${
                            item.id
                          }`
                        )
                      }
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-primary mt-2"
                      onClick={() => onAssign(item.id)}
                    >
                      Assign
                    </button>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        )}
        <CanvasModal show={showModal} onHide={onHide} isButtons={false}>
          <UserFrame cancelFun={onHide} frameId={frameId} />
        </CanvasModal>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    frameData: state.getframeDataReducer.framesList.data,
    frameDataLoading: state.getframeDataReducer.loading,
    permissions: state.loginDetailsReducer.data.roleAndPermissions,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFrameData: (searchObj: searchparam) => dispatch(getFrameData(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TemplateFrames);
