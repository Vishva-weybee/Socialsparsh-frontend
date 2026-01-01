import React from "react";
import { KTCard, KTSVG } from "../../../../../_metronic/helpers";
import { CONVERSATION } from "../../../../helpers/RoutesConstant";
import { NoDataFound } from "@src/app/components/commomComponent/common/NoDataFound";
import { Link } from "react-router-dom";

import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import { exportBotList } from "@src/app/reducers/botReducers/MyBot/myBotservice";

type Props = {
  className: string;
  visitors: any;
};

const VisitorTable: React.FC<Props> = ({ className, visitors }) => {
  return (
    <>
      <KTCard>
        <TableHeader exportToExcel={exportBotList} sheetName={"Bot_List"} />
        {visitors?.records?.length > 0 ? (
          <>
            <div className={`card ${className}`}>
              {/* <div className="card-header pt-5">
              <h3 className="card-title align-items-start flex-column">
                <span className="card-label fw-bold fs-3 mb-1">Visitors</span>
              </h3>
            </div> */}
              <div className="card-body py-3">
                <div className="table-responsive">
                  <table className="table align-middle gs-0 gy-5">
                    <thead>
                      <tr>
                        <th className="p-0 min-w-200px"></th>
                        <th className="p-0 min-w-100px"></th>
                        <th className="p-0 min-w-40px"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {visitors.records?.map((visitor: any, index: any) => (
                        <tr key={index}>
                          <td>
                            <Link
                              to={CONVERSATION}
                              className="text-dark fw-bold cursor-pointer text-hover-primary mb-1 fs-6"
                            >
                              {visitor?.visitorNumber || visitor.visitorUUId}
                            </Link>
                            {visitor?.visitorName ? (
                              <span>{visitor?.visitorName}</span>
                            ) : null}
                          </td>
                          <td>
                            <div className="d-flex flex-column w-100 me-2">
                              <div className="d-flex flex-stack mb-2">
                                <span className="text-muted me-2 fs-7 fw-semibold">
                                  {visitor.platform}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">
                            <Link
                              to={`${visitor?.visitorUUId}`}
                              className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
                            >
                              <KTSVG
                                path="/media/icons/duotune/arrows/arr064.svg"
                                className="svg-icon-2"
                              />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        ) : (
          <NoDataFound dataName="Records" />
        )}
      </KTCard>
    </>
  );
};

export { VisitorTable };
