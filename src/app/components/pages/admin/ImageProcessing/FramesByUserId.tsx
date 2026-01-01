import { useEffect } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import { getFramesbyUserId } from "../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";
import Loader from "../../../commomComponent/common/Loader";
import { BackBtn } from "../../../commomComponent/common/BackBtn";

interface Props {
  getAllFrames: any;
  framesLoading: any;
  framesData: any;
}

const FramesByUserId = ({ getAllFrames, framesLoading, framesData }: Props) => {
  const params = useParams();

  useEffect(() => {
    getAllFrames(params.id);
  }, []);

  return (
    <div className="container-xl">
      <div className="card card-flush mb-5 mb-xl-8">
        <div className="card-header pt-5 ">
          <div className="card-title head3">
            <BackBtn />
            <span className="card-label fw-bold text-dark ">Frames</span>
          </div>
        </div>
        {framesLoading && <Loader />}

        <div className="card-body">
          <div className="row g-5 g-lg-6">
            {!framesLoading &&
              framesData &&
              framesData.map((frame: any) => {
                return (
                  <div className="col-md-3">
                    <img
                      src={`${frame.framePath}`}
                      className="rounded w-100"
                      alt=""
                    />
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    framesLoading: state.framesByUserIDReducer.loading,
    framesData: state.framesByUserIDReducer.frames.data,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllFrames: (id: any) => dispatch(getFramesbyUserId(id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(FramesByUserId);
