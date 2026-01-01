import { SOCIAL_SPARSH, SOCIAL_SPARSH_EMAIL, SOCIAL_SPARSH_PHONE } from "@src/app/helpers/GlobalConstants";
import usePolicyModal, { policyData, PolicyKey } from "../../PrivacyPolicies/usePolicyModal";
import PolicyModal from "../../PrivacyPolicies/PolicyModal";

const HelpAndSupport = () => {

    const { activePolicy, openPolicyModal, closePolicyModal, policyTitle, PolicyComponent } = usePolicyModal();

    return (
        <div className="container-xxl">

            {/* contact Information */}
            <div className={`card mb-5 mb-xl-10 mt-5`}>
                <div className="card-header p-5 align-items-center">
                    <div className="card-title m-0">
                        <h3 className="fw-bold m-0">Customer Care</h3>
                    </div>
                </div>
                <div className="card-body p-5">
                    <div className="d-flex align-items-center w-100 gap-5 flex-wrap">

                        <div className="d-flex h-100 border rounded-3 flex-fill">
                            <div className="w-100 d-flex align-items-center gap-4 flex bg-white bg-opacity-75 py-5 px-5 h-100 rounded-3">
                                <a href={`tel:${SOCIAL_SPARSH_PHONE}`} className="text-gray-900 fw-bolder d-flex flex-column align-items-center">
                                    <img src="/media/appIcons/Contact-Phone.svg" alt="" className="svg-icon-primary" style={{ height: 30 }} />
                                </a>
                                <a href={`tel:${SOCIAL_SPARSH_PHONE}`} className="text-gray-900 fw-bolder d-flex flex-column align-items-center">
                                    <h3 className="fw-semibold text-muted h-25">{SOCIAL_SPARSH_PHONE}</h3>
                                </a>
                            </div>
                        </div>

                        <div className="d-flex h-100 border rounded-3 flex-fill">
                            <div className="w-100 d-flex align-items-center gap-4 flex  bg-white bg-opacity-75 py-5 px-5 h-100 rounded-3">
                                <a href={`mailto:${SOCIAL_SPARSH_EMAIL}`} className="text-gray-900 fw-bolder d-flex flex-column align-items-center">
                                    <img src="/media/appIcons/Contact-Email.svg" alt="" className="svg-icon-primary" style={{ height: 30 }} />
                                </a>
                                <a href={`mailto:${SOCIAL_SPARSH_EMAIL}`} className="text-gray-900 fw-bolder d-flex flex-column align-items-center">
                                    <h3 className="fw-semibold text-muted h-25">{SOCIAL_SPARSH_EMAIL}</h3>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* FAQ's Sections  */}
            {/* <div className={`card mb-5 mb-xl-10`}>
                <div className="card-header p-sm-8 p-3 align-items-center">
                    <div className="card-title m-0">
                        <h3 className="fw-bold m-0">FAQS</h3>
                    </div>
                </div>
                <div className="p-sm-8 p-3">

                </div>
            </div> */}

            {/* Report Us Sections  */}
            <div className={`card mb-5 mb-xl-10`}>
                <div className="card-header p-5 align-items-center">
                    <div className="card-title m-0">
                        <h3 className="fw-bold m-0">Report Us</h3>
                    </div>
                </div>
                <div className=" card-body p-5 d-flex flex-wrap justify-content-between align-items-center">
                    <p className="text-muted mb-0">Facing an issue? Let us know by submitting a quick report.</p>
                    <a href="https://socialsparsh.com/report/" target="_blank" rel="noopener noreferrer" className="border rounded p-2 bg-hover-light"> Submit a Report</a>
                </div>
            </div>

                {/* Policy Section */}
                <div className={`card mb-5 mb-xl-10`}>
                    <div className="card-header p-5 align-items-center">
                        <div className="card-title m-0">
                            <h3 className="fw-bold m-0">{SOCIAL_SPARSH} Policies</h3>
                        </div>
                    </div>
                    <div className="card-body p-5">
                        <div className="row g-4">
                            {Object.entries(policyData).map(([key, item], index) => (
                                <div 
                                    className="col-12 col-sm-6 col-md-4 col-xl-2" 
                                    key={index}
                                >
                                    <div 
                                        className="btn btn-outline btn-flex btn-active-light w-100 h-100 p-4 cursor-pointer align-item-center justify-content-center"
                                        onClick={() => openPolicyModal(key as PolicyKey)}
                                    >
                                        <span className="fw-semibold text-primary">
                                            {item.label}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {activePolicy && PolicyComponent && (
                    <PolicyModal show={!!activePolicy} onHide={closePolicyModal} title={policyTitle} Component={PolicyComponent} />
                )}

            </div>
            );
};

            export default HelpAndSupport;
