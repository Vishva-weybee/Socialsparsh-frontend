// import React from "react";
// import { useQuery } from "@tanstack/react-query";
// import { fetchCRMInsights } from "../core/_requests";
// import { KTSVG } from "@src/_metronic/helpers";

// const CRMInsights = () => {
//   const { data, isLoading } = useQuery({
//     queryKey: ["crm-insights"],
//     queryFn: fetchCRMInsights,
//   });

//   const stats = data?.data || {
//     unsolvedInquiries: 0,
//     pendingFollowups: 0,
//     pendingInvoices: 0,
//   };

//   const cards = [
//     {
//       title: "Inquiries",
//       label: "Unsolved",
//       value: stats.unsolvedInquiries,
//       color: "bg-success", // Green
//       icon: "/media/icons/duotune/general/gen005.svg",
//     },
//     {
//       title: "Follow-ups",
//       label: "Pending",
//       value: stats.pendingFollowups,
//       color: "bg-primary", // Blue
//       icon: "/media/icons/duotune/general/gen014.svg",
//     },
//     {
//       title: "Invoices",
//       label: "Pending Payment",
//       value: stats.pendingInvoices,
//       color: "bg-danger", // Pink/Red
//       icon: "/media/icons/duotune/finance/fin002.svg",
//     },
//   ];

//   if (isLoading)
//     return <div className="p-10 text-center">Loading stats...</div>;

//   return (
//     <div className="row g-5 g-xl-8">
//       {cards.map((card, index) => (
//         <div className="col-md-4" key={index}>
//           <div
//             className={`card ${card.color} hoverable card-xl-stretch mb-xl-8 shadow-sm`}
//             style={{
//               backgroundColor: card.color,
//               minHeight: "200px", // Makes it look more square
//             }}
//           >
//             <div className="card-body d-flex flex-column justify-content-between">
//               <div className="d-flex align-items-center mb-5">
//                 <div className="symbol symbol-50px me-5">
//                   <span className="symbol-label bg-white bg-opacity-15">
//                     <KTSVG
//                       path={card.icon}
//                       className="svg-icon-white svg-icon-2hx"
//                     />
//                   </span>
//                 </div>
//                 <div className="d-flex flex-column text-white">
//                   <span className="fw-bold fs-2hx">{card.value}</span>
//                   <span className="fw-semibold fs-6">{card.title}</span>
//                 </div>
//               </div>
//               <div className="text-white opacity-75 fw-bold">
//                 Total {card.label}
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default CRMInsights;

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCRMInsights } from "../core/_requests";
import { KTSVG } from "@src/_metronic/helpers";

const CRMInsights = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["crm-insights"],
    queryFn: fetchCRMInsights,
  });

  const stats = data?.data || {
    unsolvedInquiries: 0,
    pendingFollowups: 0,
    pendingInvoices: 0,
  };

  const cards = [
    {
      title: "Inquiries",
      label: "Unsolved",
      value: stats.unsolvedInquiries,
      color: "#50CD89", // Green
      icon: "/media/icons/duotune/general/gen005.svg",
    },
    {
      title: "Follow-ups",
      label: "Pending",
      value: stats.pendingFollowups,
      color: "#009EF7", // Blue
      icon: "/media/icons/duotune/general/gen014.svg",
    },
    {
      title: "Invoices",
      label: "Pending Payment",
      value: stats.pendingInvoices,
      color: "#F1416C", // Pink/Red
      icon: "/media/icons/duotune/finance/fin002.svg",
    },
  ];

  if (isLoading)
    return <div className="p-10 text-center">Loading stats...</div>;

  return (
    <div className="row g-5 g-xl-8">
      {cards.map((card, index) => (
        <div className="col-md-4" key={index}>
          <div
            className={`card hoverable shadow-sm mb-5 mb-xl-8`}
            style={{
              backgroundColor: card.color,
              minHeight: "200px", // Makes it look more square
            }}
          >
            <div className="card-body d-flex flex-column justify-content-between">
              {/* Icon Section - Matches the WhatsApp dashed circle style */}
              <div className="d-flex justify-content-center mt-2">
                <div
                  className="d-flex flex-center rounded-circle h-80px w-80px"
                  style={{ border: "1px dashed rgba(255, 255, 255, 0.4)" }}
                >
                  <KTSVG
                    path={card.icon}
                    className="svg-icon-white svg-icon-2hx"
                  />
                </div>
              </div>

              {/* Text Section */}
              <div className="d-flex align-items-center mb-2">
                <span className="fs-3x text-white fw-bold me-4">
                  {card.value}
                </span>
                <div className="d-flex flex-column">
                  <span className="text-white fw-bold fs-4">{card.title}</span>
                  <span className="text-white opacity-75 fs-7">
                    Total {card.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CRMInsights;
