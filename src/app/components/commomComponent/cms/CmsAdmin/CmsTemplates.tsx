import { connect } from "react-redux";
import { addTemplate } from "../../../../reducers/cmsReducers/templates/templatesAction";
import { useEffect } from "react";
import Loader from "../../common/Loader";
import { Title } from "../../common/Title";
import { Link, useNavigate } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import { replaceImage } from "../../../../helpers/helperFunction";
import { adminRelativePath } from "../../../../helpers/relativePath";
import {
  CMS_ADD_TEMPLATE,
  CMS_EDIT_TEMPLATE,
} from "../../../../helpers/RoutesConstant";
import { deleteTemplateAction } from "../../../../reducers/cmsReducers/cmsAdmin/cmsAdminAction";

interface props {
  getTemplateData: Function;
  templateData: any;
  deleteTemplate: Function;
}

const CmsTemplate = ({
  getTemplateData,
  templateData,
  deleteTemplate,
}: props) => {
  const navigate = useNavigate();

  useEffect(() => {
    getTemplateData();
  }, []);

  return (
    <div className="">
      <Title
        titleName="Web Template"
        breadcrumbClass="d-none"
        backbtnClass="d-none"
      />

      {templateData.loading ? (
        <div className="w-100">
          <Loader />
        </div>
      ) : (
        <div className="admin-templates">
          <Link
            to={adminRelativePath(`${CMS_ADD_TEMPLATE}`)}
            className={` shadow-sm d-flex justify-content-center align-items-center rounded-3 border border-2 border-gray-300 border-hover bg-white`}
          >
            <KTSVG
              path="/media/icons/duotune/arrows/arr075.svg"
              className="svg-icon-2 m-0 border border-1 border-dashed border-primary rounded btn btn-light-primary p-5"
            />
          </Link>
          {templateData?.templateInfo?.data?.map((x: any, i: number) => (
            <div
              className={`rounded-3 ${
                x.isDefault
                  ? "border border-primary"
                  : "border border-2 border-gray-300 border-hover"
              }`}
              key={i}
            >
              <div className="shadow-sm template-card rounded-3">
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
                      src={`${x.coverImageURL}`}
                      alt="template"
                      onError={(err: any) => replaceImage(err)}
                    />
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center name-container rounded-bottom">
                  <p className="template-name py-3">{x.templateName} </p>
                  <div className="edit-temp-btn">
                    <button
                      onClick={() =>
                        navigate(
                          adminRelativePath(`${CMS_EDIT_TEMPLATE}/${x.id}`)
                        )
                      }
                      className="use-template-btn btn"
                    >
                      <i className="fa-solid fa-pen-to-square"></i>
                    </button>

                    <button
                      onClick={() => {
                        deleteTemplate(x.id, () => getTemplateData());
                      }}
                      className="use-template-btn btn"
                    >
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    templateData: state.TemplateReducerCMS,
  };
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    getTemplateData: () => dispatch(addTemplate()),
    deleteTemplate: (id: any, callback: Function) =>
      dispatch(deleteTemplateAction(id, callback)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(CmsTemplate);
