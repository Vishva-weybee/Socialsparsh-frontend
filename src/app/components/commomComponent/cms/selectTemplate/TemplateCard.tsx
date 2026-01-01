import React from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { viewTemplate } from "../../../../reducers/cmsReducers/View/viewAction";
import { replaceImage } from "../../../../helpers/helperFunction";
import { previewTemplate } from "../../../../reducers/cmsReducers/TemplateForm/formAction";
import { postDetailsAction } from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
import { cmsRelativePath } from "@src/app/helpers/relativePath";
import { CMS_MANAGE_CONTENT } from "@src/app/helpers/RoutesConstant";
interface TemplateCardProps {
  templateCard: any;
  data: any;
  getViewTemplateData: Function;
  viewData: any;
  preview: any;
  getPreviewData: Function;
  details: any;

  getRes: any;
  postDetails: Function;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  templateCard,
  preview,
  getPreviewData,
  details,
  getRes,
  postDetails,
}) => {
  const navigate = useNavigate();
  const onPreview = (url: any) => {
    window.open(new URL(url), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="shadow-sm template-card rounded-3 cursor-pointer"
      onClick={() => {
        // why we are making post call here ?
        postDetails({ ...getRes, defaultTemplate: templateCard.id }, () => {
          navigate(cmsRelativePath(`${CMS_MANAGE_CONTENT}/${templateCard.id}`));
        });
        navigate(cmsRelativePath(`${CMS_MANAGE_CONTENT}/${templateCard.id}`));
      }}
    >
      <div>
        <div className="top-line bg-secondary d-flex align-items-center rounded-top">
          <div className="d-flex gap-1">
            <i className="fa-solid fa-circle dot-red"></i>
            <i className="fa-solid fa-circle dot-yellow"></i>
            <i className="fa-solid fa-circle dot-green"></i>
          </div>
        </div>
        <div className="img-box">
          <img
            src={`${templateCard.coverImageURL}`}
            alt="template"
            onError={(err: any) => replaceImage(err)}
          />
        </div>
      </div>
      <div className="d-flex justify-content-between align-items-center name-container rounded-bottom">
        <p className="template-name py-3">{templateCard.templateName}</p>
        <div className="edit-temp-btn">
          <button className="use-template-btn btn">
            <i className="fa-solid fa-pen-to-square"></i>
          </button>

          <button
            className="use-template-btn btn"
            disabled={preview.loading}
            onClick={(e: any) => {
              e.stopPropagation();
              onPreview(templateCard.previewURL);
            }}
          >
            <i className="fas fa-eye" id={templateCard.id} />
          </button>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    viewData: state.viewTemplateReducer,
    preview: state.previewTemplateReducer,
    details: state.loginDetailsReducer.data,
    getRes: state.getDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getViewTemplateData: (viewId: any) => dispatch(viewTemplate(viewId)),
    getPreviewData: (previewId: any) => dispatch(previewTemplate(previewId)),
    postDetails: (data: any, callback: Function, onSave: boolean) =>
      dispatch(postDetailsAction(data, callback, onSave)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TemplateCard);
