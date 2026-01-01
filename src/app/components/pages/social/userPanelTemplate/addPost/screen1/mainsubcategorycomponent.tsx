import { useEffect } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import { useScreenWidth } from "../../../../../../helpers/helperFunction";
import { getFramesbyUserId } from "../../../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";
import { getTemplate } from "../../../../../../reducers/socialReducers/template/templateAction";

import TemplatesBySubCategory from "./templatesBySubCategory";
import Loader from "../../../../../commomComponent/common/Loader";
import Preview from "./preview";

interface Props {
  getTemplateDataDispatch: any;
  templateInfo: any;
  getAllFrames: any;
  framesData: any;
  subCategory: any;
  templateInfoLoading: boolean;
  framesLoading: boolean;
  image: any;
  setImage: Function;
  frameId: any;
  setFrameId: Function;
  templateId: any;
  setTemplateId: Function;
  subCateIds: any;
  setPreviewTemplate: Function;
  previewTemplate: any;
  setAvgImg: Function;
}

const Mainsubcategorycomponent = ({
  getTemplateDataDispatch,
  templateInfo,
  getAllFrames,
  framesData,
  subCategory,
  framesLoading,
  templateInfoLoading,
  image,
  setImage,
  setAvgImg,
  frameId,
  setFrameId,
  templateId,
  setTemplateId,
  subCateIds,
  setPreviewTemplate,
  previewTemplate,
}: Props) => {
  const params = useParams();
  const screenWidth = useScreenWidth();

  useEffect(() => {
    if (framesData && framesData.length > 0) {
      setFrameId(framesData[0].id);
    }
  }, [framesData]);

  useEffect(() => {
    if (params.id && !templateId) {
      getTemplateDataDispatch(params.id);
      setTemplateId(params.id);
    }
  }, [params.id]);

  useEffect(() => {
    if (framesData === undefined) {
      getAllFrames();
    }
  }, [framesData]);

  return (
    <>
      {framesLoading || templateInfoLoading ? (
        <Loader fullScreen />
      ) : (
        <div
          className={`d-flex justify-content-between align-items-${
            screenWidth <= 991 ? "center flex-column" : "start"
          } gap-5 addpost-steps-wrapper-inner`}
        >
          <div className={`preview-carousel card p-0 add-post-sticky`}>
            <Preview
              templateInfo={previewTemplate}
              image={image}
              framesData={framesData}
              setFrameId={setFrameId}
            />
          </div>
          <TemplatesBySubCategory
            setImage={setImage}
            setAvgImg={setAvgImg}
            setTemplateId={setTemplateId}
            subCateIds={subCateIds}
            setPreviewTemplate={setPreviewTemplate}
            previewTemplate={previewTemplate}
          />
        </div>
      )}
    </>
  );
};
export const mapStateToProps = (state: any) => {
  return {
    framesLoading: state.framesByUserIDReducer.loading,
    framesData: state.framesByUserIDReducer.frames.data,
    templateInfo: state.getTemplateReducer.template,
    templateInfoLoading: state.getTemplateReducer.loading,

    subCategory: state.relatedSubCategoryReducer?.subCategory?.data,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllFrames: () => dispatch(getFramesbyUserId()),
    getTemplateDataDispatch: (id: number) => dispatch(getTemplate(id)),
  };
};

const connectFramesByUserID = connect(
  mapStateToProps,
  mapDispatchToProps
)(Mainsubcategorycomponent);
export default connectFramesByUserID;
