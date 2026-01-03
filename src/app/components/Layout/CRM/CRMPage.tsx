import HeaderWrapper from "@src/_metronic/layout/components/header/HeaderWrapper";
import React from "react";

const CRMPage = () => {
  return (
    <div className="card shadow-sm m-5">
      <div className="card-header">
        <h3 className="card-title">CRM Module</h3>
      </div>
      <div className="card-body">
        <h1 className="fw-bold text-gray-800">CRM Page here</h1>
        <p className="text-gray-500 fs-4">
          Welcome to the new CRM module dashboard.
        </p>
      </div>
    </div>
  );
};

export default CRMPage;

// import React, { FC } from "react";
// import { WithChildren } from "@src/_metronic/helpers";

// const CRMLayout: FC<WithChildren> = ({ children }) => {
//   return (
//     <>
//       {/* This component usually handles the horizontal tab menu automatically
//           by looking at the current 'app' in the route */}
//       {children}
//     </>
//   );
// };

// export default CRMLayout;
