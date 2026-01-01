import Ai from "@src/app/components/commomComponent/common/Ai";
import { GENERATE_DATA } from "@src/app/helpers/config";
import { getBrandInfoAction } from "@src/app/reducers/onBoardingReducers/onboardingAction";
import { useFormikContext } from "formik";
import { FC, useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  getObjectFromLocalStorage,
  setObjectInLocalStorage,
  useScreenWidth,
} from "../../../../../../helpers/helperFunction";
import { getCaptionByTemplate } from "../../../../../../reducers/socialReducers/Captions/getCaptionBySubCategoryAction";
import { storeCaption } from "../../../../../../reducers/socialReducers/addPost/captionAction";
import { getSubCategory } from "../../../../../../reducers/socialReducers/category/categoryAction";
import { getDownloadedTemplateLayoutById } from "../../../../../../reducers/socialReducers/template/templateAction";
import Loader from "../../../../../commomComponent/common/Loader";
import TempImg from "../TempImg";

interface Props {
  getCaptionByTemplateDispatch: any;
  getDownloadTemplateByIdDispatch: Function;
  getSubCategoryData: any;
  subCategoryInfoLoading: any;
  frameDataByIdLoading: any;
  getCaptionByTemplateData: any;
  storedCaption: string;
  addFinalCaption: any;
  theCaption: any;
  setTheCaption: Function;
  captionError: boolean;
  setCaptionError: Function;
  subCategoryInfo: any;
  brandInfoRes: any;
  getBrandInfo: Function;
}

const AddContentScreen: FC<Props> = ({
  getCaptionByTemplateDispatch,
  getDownloadTemplateByIdDispatch,
  subCategoryInfoLoading,
  frameDataByIdLoading,
  getCaptionByTemplateData,
  storedCaption,
  addFinalCaption,
  theCaption,
  setTheCaption,
  captionError,
  setCaptionError,
  subCategoryInfo,
  brandInfoRes,
  getBrandInfo,
}) => {
  const screenWidth = useScreenWidth();
  const { subCategory, loading } = subCategoryInfo;
  const postData = getObjectFromLocalStorage("postData");
  const [currentCaptionIndex, setCurrentCaptionIndex] = useState(0);
  const [tags, setTags] = useState<string[]>(
    postData?.tags ? postData?.tags : []
  );
  const { setFieldValue } = useFormikContext();
  const onDelete = (i: number) => {
    let selected = tags;
    const filtered = selected.filter((item, index) => i !== index);
    setTags(filtered);
  };
  useEffect(() => {
    const storedData = getObjectFromLocalStorage("postData");

    setObjectInLocalStorage("postData", {
      ...storedData,
      tags: [...tags],
    });
  }, [tags]);

  useEffect(() => {
    getCaptionByTemplateDispatch(postData?.templateId);
    getBrandInfo();
  }, []);

  const handleCaptionChange = (e: any, caption: string) => {
    setTheCaption(e);
    if (caption) {
      addFinalCaption(caption);
      const storedData = getObjectFromLocalStorage("postData");
      setObjectInLocalStorage("postData", { ...storedData, editedCaption: caption,});
    }
    setCaptionError(false);
  };

  if (subCategoryInfoLoading || frameDataByIdLoading) {
    return <Loader />;
  }
  return (
    <div
      className={` d-flex justify-content-between align-items-center align-items-md-start flex-md-row flex-column-reverse gap-3 gap-md-5 pb-3`}
    >
      <div
        className={`bg-white rounded p-0 p-md-5 ${
          screenWidth > 992 ? "preview-carousel" : "add-content-left"
        }`}
      >
        {!subCategoryInfoLoading && !frameDataByIdLoading && (
          <div className="d-flex">
            <div className="position-relative w-500 h-500">
              <TempImg />
              <img
                draggable="false"
                alt="img"
                src={postData?.frameImage}
                decoding="async"
                data-nimg="fill"
                className="frame-images"
              />
            </div>
          </div>
        )}
      </div>
      <div className={` add-post-right bg-light`}>
        <div style={{ position: "relative" }}>
          <textarea
            placeholder={"Click on AI to generate caption"}
            name="Caption"
            className={`form-control form-control-lg rounded w-100 ${
              captionError ? "border border-danger" : "border-0"
            } h-300px mh-300px`}
            id={"post_ai"}
            onChange={(e: any) => {
              handleCaptionChange(e.target.value, e.target.value);
            }}
            value={theCaption}
          ></textarea>
          <Ai
            isSocial={true}
            targetId="post_ai"
            callback={(e: string, aiTags: string[], caption: string) => {
              handleCaptionChange(e, caption);
            }}
            dataLossConfirm={theCaption !== "" || tags.length > 0}
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
            }}
            data={{
              // context: "Social media post",
              category: subCategory?.data[0]?.name,
              number_of_words: 50,
              number_of_paragraphs: 1,
              number_of_hashtag: 10,
            }}
            dataUrl={GENERATE_DATA}
          />
        </div>
      </div>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    getCaptionByTemplateData: state.getCaptionByTemplateReducer?.caption?.data,
    frameDataByIdLoading: state.getDownloadFrameDatabyIdReducer.loading,
    subCategoryInfoLoading: state.getSubCategoryReducer.loading,
    subCategoryInfo: state.relatedSubCategoryReducer,
    storedCaption: state.captionReducer?.formValues,
    brandInfoRes: state.addBrandInfoReducer.res,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getCaptionByTemplateDispatch: (id: any) =>
      dispatch(getCaptionByTemplate(id)),
    getDownloadTemplateByIdDispatch: (id: any) =>
      dispatch(getDownloadedTemplateLayoutById(id)),
    getSubCategoryData: (id: number) => dispatch(getSubCategory(id)),
    addFinalCaption: (values: any) => dispatch(storeCaption(values)),
    getBrandInfo: (id: any) => dispatch(getBrandInfoAction(id && id)),
  };
};

const connectcontent = connect(
  mapStateToProps,
  mapDispatchToProps
)(AddContentScreen);
export default connectcontent;
