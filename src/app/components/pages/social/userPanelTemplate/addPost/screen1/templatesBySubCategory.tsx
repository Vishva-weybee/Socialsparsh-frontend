import React, { memo, useEffect } from "react";
import "react-multi-carousel/lib/styles.css";
import { connect } from "react-redux";
import { fetchRelatedSubCategory } from "../../../../../../reducers/socialReducers/ui/uiAction";
import Loader from "../../../../../commomComponent/common/Loader";
import {
  getObjectFromLocalStorage,
  replaceImage,
  setObjectInLocalStorage,
  useScreenWidth,
} from "../../../../../../helpers/helperFunction";
import ErrorMessage from "../../../../../../helpers/ErrorMessage";
import { setTemplateToRedux } from "../../../../../../reducers/socialReducers/template/templateAction";
import { useLocation, useParams } from "react-router-dom";

export interface Props {
  getRelatedTemplatesBySubCat: any;
  subCategory: any;
  setTemplate: Function;
  setImage: Function;
  setAvgImg: Function;
  setTemplateId: Function;
  subCateIds: any;
  setPreviewTemplate: Function;
  previewTemplate: any;
}

const TemplatesBySubCategory: React.FC<Props> =  ({
  getRelatedTemplatesBySubCat,
  subCategory,
  setImage,
  setAvgImg,
  setTemplateId,
  subCateIds,
  setPreviewTemplate,
  previewTemplate,
}) => {
  const screenWidth = useScreenWidth();
  const location = useLocation();
  const params = useParams();

  useEffect(() => {
    if (location.state || subCateIds) {
      // getRelatedTemplatesBySubCat(location.state ? location.state : subCateIds);
      // if reducer don't have data  &&  id of reducer's data AND id of requested subcate are not same  ->  make API call
     
      if (
        // !subCategory?.subCategory?.data  
        // ||
        subCategory.loading != true &&
       (subCategory && subCategory.subCategory && subCategory.subCategory.data &&
          subCategory.subCategory.data[0].id) != params.id
      ) {
        getRelatedTemplatesBySubCat(subCateIds ? subCateIds : params.id);
      }
    }
  }, []);

  const storedData = getObjectFromLocalStorage("postData");

  useEffect(() => {
    if (subCategory && subCategory.subCategory  && subCategory.subCategory.data ) {
      setPreviewTemplate(
        subCategory?.subCategory?.data &&
          subCategory?.subCategory?.data[0]?.templates[0]
      );
      setImage(
        storedData.templateImage ||
          (subCategory?.subCategory?.data &&
            subCategory?.subCategory?.data[0]?.templates[0]?.templateImageURL)
      );

      setAvgImg(
        storedData.averageImage ||
          (subCategory?.subCategory?.data &&
            subCategory?.subCategory?.data[0]?.templates[0]?.imageURL
              .averageImage)
      );
      setTemplateId(
        storedData.templateId ||
          (subCategory?.subCategory?.data &&
            subCategory?.subCategory?.data[0]?.templates[0]?.id)
      );
    }
  }, [subCategory?.subCategory?.data]);

  const handleImagechange = (
    template: any,
    url: string,
    tId: number,
    event: React.MouseEvent<HTMLImageElement>
  ) => {
    const storedData = getObjectFromLocalStorage("postData");
    const newData = {
      ...storedData,
      templateId: tId,
      templateImage: url,
      averageImage: template.imageURL.averageImage,
    };
    setObjectInLocalStorage("postData", newData);
    setTemplateId(tId);
    setImage(url);
    setAvgImg(template.imageURL.averageImage);
    setPreviewTemplate(template);
  };

  return (
    <div className="overflow-auto add-post-right bg-white rounded p-md-5 p-2 mt-3 mt-md-0">
      {subCategory.loading && <Loader />}
      {subCategory.error && <ErrorMessage err={subCategory.error} />}
      {!subCategory.loading && !subCategory.error && (
        <div
          className={`gap-1 gap-md-4 preview-related-templates overflow-auto`}
          style={{ borderRadius: "0" }}
        >
          {subCategory?.subCategory?.data?.map((x: any) =>
            x.templates?.map((template: any, index: any) => {
              return (
                <div key={index} className="d-flex justify-content-center">
                  <img
                    className="tempalteimages shadow-sm cursor-pointer border border-hover"
                    src={template?.templateImageURL}
                    id={template?.id}
                    onError={(err: any) => replaceImage(err)}
                    alt="related template"
                    onClick={(event: React.MouseEvent<HTMLImageElement>) =>
                      handleImagechange(
                        template,
                        template?.templateImageURL,
                        template?.id,
                        event
                      )
                    }
                  />
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    subCategory: state.relatedSubCategoryReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getRelatedTemplatesBySubCat: (category: any) =>
      dispatch(fetchRelatedSubCategory(category)),
    setTemplate: (template: any) => dispatch(setTemplateToRedux(template)),
  };
};

const connectComponent = connect(
  mapStateToProps,
  mapDispatchToProps
)(TemplatesBySubCategory);
export default connectComponent;
