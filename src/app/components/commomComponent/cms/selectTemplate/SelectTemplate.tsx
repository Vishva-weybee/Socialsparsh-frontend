import React, { useEffect } from "react";
import { addTemplate } from "../../../../reducers/cmsReducers/templates/templatesAction";
import { connect } from "react-redux";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import Loader from "../../common/Loader";
import TemplateCard from "./TemplateCard";
import { getDetailsAction } from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
interface HomeProps {
  getTemplateData: Function;
  templateData: any;
  tempDetails: any;
  details: any;
  getDetails: Function;
  getRes: any;
}

const Home: React.FC<HomeProps> = ({
  getTemplateData,
  templateData,
  tempDetails,
  details,
  getDetails,
  getRes,
}) => {
  useEffect(() => {
    getTemplateData();
    if (!getRes) {
      getDetails();
    }
  }, []);
  if (templateData.loading) {
    return <Loader fullScreen />;
  }
  return (
    <div className="container-fluid">
      {templateData.error ? (
        <ErrorMessage err={templateData.error} />
      ) : (
        <>
          {/* <Title titleName="Templates" backbtnClass="d-none" breadcrumbClass="d-none" /> */}

          <div className="head4 mb-3">Templates</div>

          {templateData.templateInfo.success && (
            <div className="all-templates">
              {templateData.templateInfo.data?.map((x: any, i: number) => (
                <div
                  className={`rounded-3 border  ${
                    (tempDetails?.defaultTemplate
                      ? tempDetails?.defaultTemplate
                      : details?.webInfo?.defaultTemplate) == x.id
                      ? "border-primary"
                      : "border-2 border-gray-300 border-hover"
                  }`}
                  key={i}
                >
                  <TemplateCard
                    templateCard={x}
                    data={templateData.templateInfo.data}
                  />
                </div>
              ))}
            </div>
            // <PaginatedItems itemsPerPage={6} data={templateData.templateInfo.data} isLoading={templateData.loading} />
          )}
        </>
      )}
    </div>
  );
};
const mapStateToProps = (state: any) => {
  return {
    templateData: state.TemplateReducerCMS,
    tempDetails: state.getDetailsReducer.data,
    details: state.loginDetailsReducer.data,
    getRes: state.getDetailsReducer.data,
  };
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    getTemplateData: () => dispatch(addTemplate()),
    getDetails: () => dispatch(getDetailsAction()),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Home);
