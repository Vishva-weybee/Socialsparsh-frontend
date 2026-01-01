import { appsInfo } from "@src/app/helpers/globalVariables";
import { PlanModel } from "./components/Billing/BillingStatus";
import { useEffect, useState } from "react";

interface UserAppsModel {
  plan: PlanModel;
}

const UserApps: React.FC<UserAppsModel> = ({ plan }) => {
  const [defaultApps, setDefaultApps] = useState<number[]>();

  useEffect(() => {
    const countApp = plan?.apps?.map((x: any) => x.assigned != null && x.app);
    setDefaultApps([...countApp]);
  }, [plan]);

  return (
    <div className={`card`}>
      <div className=" card-flush pt-0">
        <div
          id="kt_ecommerce_products_table_wrapper"
          className="dataTables_wrapper dt-bootstrap4 no-footer"
        >
          <div className="table-responsive">
            <table
              className="table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer"
              id="kt_ecommerce_products_table"
            >
              <thead>
                <tr className="text-sm-start text-center text-gray-400 fw-bold fs-7 gs-0">
                  <th
                    className="min-sm-w-100px"
                    tabIndex={0}
                    aria-controls="kt_ecommerce_products_table"
                    rowSpan={1}
                    colSpan={1}
                    style={{ width: "30%" }}
                  >
                    App
                  </th>
                  <th
                    className="text-sm-end text-center min-sm-w-100px"
                    tabIndex={0}
                    aria-controls="kt_ecommerce_products_table"
                    rowSpan={1}
                    colSpan={1}
                    style={{ width: "30%" }}
                  >
                    Used
                  </th>
                  <th
                    className="text-end min-sm-w-100px"
                    tabIndex={0}
                    aria-controls="kt_ecommerce_products_table"
                    rowSpan={1}
                    colSpan={1}
                    style={{ width: "20%" }}
                  >
                    Assigned
                  </th>
                  <th
                    className="text-sm-end text-center min-sm-w-100px"
                    tabIndex={0}
                    aria-controls="kt_ecommerce_products_table"
                    rowSpan={1}
                    colSpan={1}
                    style={{ width: "20%" }}
                  ></th>
                </tr>
              </thead>
              <tbody className="fw-semibold text-gray-600">
                {plan?.apps &&
                  appsInfo.map((app: any, index: number) => {
                    return (
                      <tr className="even" key={index}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img
                              src={app.logo}
                              className="w-sm-30px w-20px me-sm-6 me-3"
                              alt={app.name}
                            />
                            <div className="d-flex flex-column">
                              <span className="fs-sm-5 fs-6 text-dark fw-bold">
                                {app.name}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="text-sm-end text-center pe-0">
                          <span className="fw-bolda">
                            {defaultApps?.includes(app.id)
                              ? plan?.apps?.find((x: any) => x.app == app.id)
                                  ?.used
                              : "-"}
                          </span>
                        </td>
                        <td className="text-sm-end text-center pe-0">
                          <span className="fw-bold">
                            {defaultApps?.includes(app.id)
                              ? plan?.apps?.find((x: any) => x.app == app.id)
                                  ?.assigned
                              : "-"}
                          </span>
                        </td>
                        <td className="text-end pe-sm-15 pe-7">
                          {defaultApps?.includes(app.id) ? (
                            <i className="fa-solid fa-check text-success fs-2"></i>
                          ) : (
                            <i className="fa-solid fa-xmark text-danger fs-2"></i>
                          )}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserApps;
