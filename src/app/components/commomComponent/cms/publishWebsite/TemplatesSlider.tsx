import { FC, useEffect, useRef, useState } from "react";
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import { useNavigate, useParams } from "react-router-dom";
import { replaceImage, useScreenWidth } from "../../../../helpers/helperFunction";
import { addTemplate } from "../../../../reducers/cmsReducers/templates/templatesAction";
import { connect } from "react-redux";
import Loader from "../../common/Loader";
import { CustomArrow } from "../../common/Carousels/CustomArrow";
import { previewTemplate } from "../../../../reducers/cmsReducers/TemplateForm/formAction";
import { cmsRelativePath } from "../../../../helpers/relativePath";
import { CMS_PUBLISH_WEBSITE } from "../../../../helpers/RoutesConstant";

export interface Props {
  templates: any;
  getTemplate: Function;
  loading: boolean;
  error: any;
  preview: any;
  getPreviewData: Function;
  details: any;
}

const TemplatesSlider: FC<Props> = ({ templates, getTemplate, loading, error, getPreviewData, preview, details }) => {
  const navigate = useNavigate();
  const crousalRef = useRef<any>();
  const screenWidth = useScreenWidth();
  const { id } = useParams();
  const [currentState, setCurrentState] = useState<any>({ currentSlide: 0 });
  const [previewId, setPreviewId] = useState(null);
  const [orderedTemplates,SetOrderedTemplates] = useState<any>()

  useEffect(()=>{
    if(templates.data){
    var matchingTemplate = templates.data.find((template: any) => template.id == id);

  // Filter out the object with the matching id from the array
  var remainingTemplates = templates.data.filter((template: any) => template.id != id);

  // Combine the matching template at the beginning of the array
  const sortedTemplates = matchingTemplate ? [matchingTemplate, ...remainingTemplates] : remainingTemplates;
  SetOrderedTemplates(sortedTemplates)
    }
  },[templates])

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 2000 },
      items: 3,
    },
    LargeDesktop: {
      breakpoint: { max: 1999, min: 1400 },
      items: 3,
    },
    MediumDesktop: {
      breakpoint: { max: 1399, min: 1200 },
      items: 3,
    },
    SmallDesktop: {
      breakpoint: { max: 1199, min: 768 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 768, min: 575 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 757, min: 0 },
      items: 1.4,
    },
  };

  const handleAfterChange = () => {
    setCurrentState(crousalRef?.current?.state);
  };

  const visibleSlides = Math.floor(
    Object.values(responsive).find((x: any, index: number) => screenWidth < x.breakpoint.max && screenWidth > x.breakpoint.min)?.items || 3
  );

  useEffect(() => {
    getTemplate();
  }, []);

  return (
    <>
      {loading || !orderedTemplates? (
        <Loader />
      ) : (
        <>
          {orderedTemplates != undefined &&  orderedTemplates && (
            <div className="d-flex align-items-center w-100 position-relative all-templates mb-10">
              {currentState?.currentSlide !== 0 && screenWidth > 766 && (
                <CustomArrow
                  type={"left"}
                  onClick={() => {
                    crousalRef.current.previous();
                  }}
                />
              )}
              <Carousel
                ref={crousalRef}
                swipeable={true}
                draggable={true}
                showDots={false}
                infinite={false}
                responsive={responsive}
                keyBoardControl={true}
                containerClass="carousel-container w-100"
                itemClass="px-2"
                arrows={false}
                partialVisible={false}
                renderButtonGroupOutside={true}
                afterChange={handleAfterChange}
              >
                {orderedTemplates?.map((template: any, i: any) => {
                  return (
                    <div
                      className={`rounded-3 border ${id == template.id ? " border-primary" : "border-2 border-gray-300 border-hover"} `}
                      key={i}
                      onClick={() => navigate(cmsRelativePath(`${CMS_PUBLISH_WEBSITE}/${template.id}`))}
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
                            <img src={`${template.coverImageURL}`} alt="template" onError={(err: any) => replaceImage(err)} />
                          </div>
                        </div>
                        <div className="d-flex justify-content-between align-items-center name-container rounded-bottom">
                          <p className="template-name py-3">{template.templateName}</p>
                          <div className="edit-temp-btn">
                            <button
                              className="use-template-btn btn"
                              disabled={preview.loading}
                              id={template.id}
                              onClick={(e: any) => {
                                getPreviewData(template.id);
                                setPreviewId(e.target.id);
                              }}
                            >
                              {preview.loading && template.id == previewId ? (
                                <span className="spinner-border spinner-border-sm align-middle ms-2" />
                              ) : (
                                <i className="fas fa-eye" id={template.id} />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </Carousel>
              {currentState?.currentSlide + currentState?.slidesToShow !== currentState?.totalItems &&
                orderedTemplates?.length > visibleSlides &&
                screenWidth > 766 && (
                  <CustomArrow
                    type={"right"}
                    onClick={() => {
                      crousalRef.current.next();
                    }}
                  />
                )}
            </div>
          )}
        </>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    templates: state.TemplateReducerCMS.templateInfo,
    error: state.TemplateReducerCMS.error,
    loading: state.TemplateReducerCMS.loading,

    preview: state.previewTemplateReducer,
    details: state.loginDetailsReducer.data,
  };
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    getTemplate: () => dispatch(addTemplate()),
    getPreviewData: (previewId: any) => dispatch(previewTemplate(previewId)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(TemplatesSlider);
