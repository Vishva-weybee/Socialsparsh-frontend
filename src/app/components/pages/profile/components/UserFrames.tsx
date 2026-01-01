import Loader from "@src/app/components/commomComponent/common/Loader";
import { NoDataFound } from "@src/app/components/commomComponent/common/NoDataFound";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { ITEMS_PER_PAGE_FRAME } from "@src/app/helpers/GlobalConstants";
import { searchparam } from "@src/app/helpers/helperFunction";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { getFramesWithPagination } from "@src/app/reducers/adminReducers/frameByUserId/framesByUserIdAction";
import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { ModalBody } from "react-bootstrap";
import { KTSVG } from "@src/_metronic/helpers";

interface Props {
  framesData: any;
  framesLoading: any;
  getFrames: Function;
}

const UserFrames = ({ framesData, framesLoading, getFrames }: Props) => {
  const { searchObj } = useSearchObj();
  const { id } = useParams();

  const [previewFrame, setPreviewFrame] = useState({
    show: false,
    frameImg: "",
  });

  useEffect(() => {
    if (searchObj) {
      getFrames({ ...searchObj, UserId: id });
    }
  }, [searchObj]);

  return (
    <div className="my-8">
      {framesLoading && <Loader />}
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

      {/* Frame Preview Modal  */}
      <CanvasModal
        onHide={() => setPreviewFrame({ show: false, frameImg: "" })}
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
            <button
              type="button"
              onClick={() => setPreviewFrame({ show: false, frameImg: "" })}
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
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    framesLoading: state.framesWithPaginationReducer.loading,
    framesData: state.framesWithPaginationReducer.frames.data,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getFrames: (searchObj: searchparam, callback?: Function) =>
      dispatch(getFramesWithPagination(searchObj, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UserFrames);
