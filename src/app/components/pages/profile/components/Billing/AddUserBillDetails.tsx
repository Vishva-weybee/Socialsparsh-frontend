import AddEditUserPlan from "./AddEditUserPlan";
import { KTSVG } from "@src/_metronic/helpers";

const AddUserBillDetails = () => {
  return (
    <div className="container-xxl">
      <div className={`card mb-5 mb-xl-10`}>
        <div className="card-header align-items-center">
          <div className="card-title m-0">
            <button
              className="btn btn-link p-0 fw-bold fs-3 text-gray-800 text-hover-primary collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#kt_add_subscription_plan_body"
              aria-expanded="false"
              aria-controls="kt_add_subscription_plan_body"
            >
              <h3 className="fw-bold m-0 d-inline-flex align-items-center">
                Add Subscription Plan
                <KTSVG
                  path="/media/icons/duotune/arrows/arr072.svg"
                  className="svg-icon-3 ms-2 rotate-180"
                />
              </h3>
            </button>
          </div>
        </div>
        <div
          id="kt_add_subscription_plan_body"
          className="collapse"
        >
          <AddEditUserPlan />
        </div>
      </div>
    </div>
  );
};

export default AddUserBillDetails;
