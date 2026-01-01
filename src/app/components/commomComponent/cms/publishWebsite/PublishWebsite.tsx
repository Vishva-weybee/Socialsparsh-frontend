import OurDomain from "./OurDomain";
import YourDomain from "./YourDomain";
import { Title } from "../../../commomComponent/common/Title";
import { connect } from "react-redux";
import TemplatesSlider from "./TemplatesSlider";
import { GetWebLink } from "./GetWebLink";
import { AxiosError, AxiosResponse } from "axios";
import { validateCname } from "@src/app/reducers/cmsReducers/domainDetails/domainService";
import { useState } from "react";
import LoadingBtn from "../../common/LoadingBtn";
import { KTSVG } from "@src/_metronic/helpers";
import {
  showToastMessageFailure,
  showToastMessageSuccess,
} from "@src/app/helpers/helperFunction";

export interface props {
  domainDetails: any;
}

const PublishWebsite: React.FC<props> = ({ domainDetails }) => {
  const [validating, setValidating] = useState<boolean>(false);
  const tabs = [
    { name: "FTP", component: <YourDomain /> },
    { name: "CNAME", component: <OurDomain /> },
  ];

  return (
    <div className="app-container container-xxl">
      {domainDetails.domainUrl && (
        <div className="mb-10">
          <Title
            titleName="Website Link"
            breadcrumbClass="d-none"
            backbtnClass="d-none"
          />

          <GetWebLink htmlLink={domainDetails.domainUrl} />
        </div>
      )}

      <Title
        titleName="Templates"
        breadcrumbClass="d-none"
        backbtnClass="d-none"
      />
      <TemplatesSlider />

      <Title
        titleName="Publish Website"
        breadcrumbClass="d-none"
        backbtnClass="d-none"
      />
      <div className="accordion" id="kt_accordion_1">
        {tabs.map((tab: any, i: any) => {
          return (
            <div
              className={`accordion-item ${i == tabs.length - 1 ? "" : "mb-6"}`}
              key={i}
            >
              <h2
                className="accordion-header"
                id={`kt_accordion_1_header_${i + 1}`}
              >
                <button
                  className={`accordion-button fs-4 fw-bold`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#kt_accordion_1_body_${i + 1}`}
                  aria-expanded={`${i == 0 ? true : false}`}
                  aria-controls={`kt_accordion_1_body_${i + 1}`}
                >
                  {tab.name}
                </button>
              </h2>
              <div
                id={`kt_accordion_1_body_${i + 1}`}
                className={`accordion-collapse collapse show`}
                aria-labelledby={`kt_accordion_1_header_${i + 1}`}
                data-bs-parent="#kt_accordion_1"
              >
                <div className="accordion-body">{tab.component}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    domainDetails: state.getYourDomainReducer.domainDetails,
  };
};

export default connect(mapStateToProps)(PublishWebsite);
