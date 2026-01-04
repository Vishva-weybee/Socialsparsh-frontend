// import React, { useState, useEffect } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { fetchInquiryList } from "../core/_requests";
// import { useSearchObj } from "@src/app/hooks/useSearchObj";
// import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
// import FilterDateRangePicker from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/DateRangePicker";
// import { Title } from "@src/app/components/commomComponent/common/Title";
// import AddInquiryModal from "./AddInquiryModal";

// const InquiryList = () => {
//   const { searchObj, setSearchParams } = useSearchObj();
//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState<"add" | "edit" | "view">("add"); // New state
//   const [selectedId, setSelectedId] = useState<number | null>(null);
//   const [mode, setMode] = useState<"add" | "edit" | "view">("add");

//   //   const { data, isLoading, refetch } = useQuery({
//   //     queryKey: ["inquiries", query],
//   //     queryFn: () => fetchInquiryList(query),
//   //   });

//   const { data, isLoading, refetch } = useQuery({
//     queryKey: ["inquiries", searchObj],
//     queryFn: async () => {
//       const response = await fetchInquiryList(searchObj);
//       // Ensure the structure matches what ItemListTable expects
//       return {
//         success: response.success,
//         data: {
//           records: response.data.records || response.data.Records || [],
//           total_Record_Count:
//             response.data.total_Record_Count ||
//             response.data.Total_Record_Count ||
//             0,
//         },
//       };
//     },
//   });

//   // Color coding based on your design image
//   const getStatusBadge = (status: number) => {
//     switch (status) {
//       case 1:
//         return (
//           <span className="badge badge-light-danger fw-bold">Unsolved</span>
//         );
//       case 2:
//         return (
//           <span className="badge badge-light-warning fw-bold">Pending</span>
//         );
//       case 3:
//         return (
//           <span className="badge badge-light-success fw-bold">Solved</span>
//         );
//       default:
//         return <span className="badge badge-light-secondary">N/A</span>;
//     }
//   };

//   const HEADER_DATA = [
//     { title: "First Name", columnName: "firstName", class: "min-w-120px" },
//     { title: "Last Name", columnName: "lastName", class: "min-w-120px" },
//     { title: "Company Name", columnName: "companyName", class: "min-w-150px" },
//     { title: "Phone Number", columnName: "phoneNumber", class: "min-w-125px" },
//     { title: "Email", columnName: "email", class: "min-w-150px" },
//     {
//       title: "Products/Services",
//       columnName: "productService",
//       class: "min-w-150px",
//     },
//     { title: "Description", columnName: "description", class: "min-w-200px" }, // ADDED
//     {
//       title: "Status",
//       columnName: "status",
//       class: "min-w-100px",
//       customRender: (item: any) => getStatusBadge(item.status),
//     },
//     {
//       title: "Action",
//       class: "text-end min-w-100px",
//       customRender: (item: any) => (
//         <div className="d-flex justify-content-end flex-shrink-0">
//           <button
//             className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
//             // onClick={() => {
//             //   setSelectedId(item.id);
//             //   setMode("edit");
//             //   setShowModal(true);
//             // }}
//             onClick={() => {
//               setSelectedId(item.id);
//               setModalMode("edit");
//               setShowModal(true);
//             }}
//           >
//             <i className="fa-solid fa-pencil fs-3"></i>
//           </button>
//           <button
//             className="btn btn-icon btn-bg-light btn-active-color-danger btn-sm"
//             // onClick={() => {
//             //   setSelectedId(item.id);
//             //   setMode("view");
//             //   setShowModal(true);
//             // }}
//             onClick={() => {
//               setSelectedId(item.id);
//               setModalMode("view");
//               setShowModal(true);
//             }}
//           >
//             <i className="fa-solid fa-eye fs-3"></i>
//           </button>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <>
//       <div className="d-flex flex-stack mb-5">
//         <Title
//           titleName="Inquiries"
//           breadcrumbClass="d-none"
//           backbtnClass="d-none"
//         />
//         <button
//           className="btn btn-primary text-nowrap"
//           //   onClick={() => setShowModal(true)}
//           onClick={() => {
//             setModalMode("add");
//             setSelectedId(null);
//             setShowModal(true);
//           }}
//         >
//           <i className="fa-solid fa-plus me-2"></i> Add Inquiry
//         </button>
//       </div>

//       <div className="card">
//         <div className="card-header border-0 pt-6">
//           <div className="card-title">
//             {/* Search Input */}
//             <div className="d-flex align-items-center position-relative my-1">
//               <i className="fa-solid fa-magnifying-glass position-absolute ms-4"></i>
//               <input
//                 type="text"
//                 className="form-control form-control-solid w-250px ps-12"
//                 placeholder="Search Inquiries"
//                 onChange={(e) =>
//                   setSearchParams({
//                     ...searchObj,
//                     Search: e.target.value,
//                     PageNumber: "1",
//                   })
//                 }
//               />
//             </div>
//           </div>
//           <div className="card-toolbar gap-3">
//             <select
//               className="form-select form-select-solid w-150px"
//               onChange={(e) =>
//                 setSearchParams({
//                   ...searchObj,
//                   status: e.target.value,
//                   PageNumber: "1",
//                 })
//               }
//             >
//               <option value="">Select Status</option>
//               <option value="1">New</option>
//               <option value="2">Contacted</option>
//               <option value="3">Converted</option>
//               <option value="4">Lost</option>
//             </select>
//             <FilterDateRangePicker
//               rangeWithTime={false}
//               placeHolder="Date Range"
//             />
//           </div>
//         </div>

//         <div className="card-body py-4">
//           <ItemListTable
//             className="mb-5 mb-xl-8" // Add this (you can leave it empty "" if you want)
//             title="Inquiry List" // Add this (the title displayed above the table)
//             // headerData={HEADER_DATA}
//             // tableData={data}
//             // loading={isLoading}
//             headerData={HEADER_DATA}
//             // Provide an empty structure if data is loading
//             tableData={
//               data || {
//                 success: true,
//                 data: { records: [], total_Record_Count: 0 },
//               }
//             }
//             loading={isLoading}
//             actionIcon={[]}
//             updateItem={() => {}}
//             getListData={() => refetch()}
//             addItem={""}
//           />
//         </div>
//       </div>

//       {/* <AddInquiryModal
//         show={showModal}
//         handleClose={() => setShowModal(false)}
//         onSuccess={() => refetch()}
//         mode={modalMode}
//         id={selectedId}
//       /> */}

//       {showModal && (
//         <AddInquiryModal
//           // The 'key' forces the component to reset whenever you switch
//           // between different inquiries or back to 'add' mode
//           key={selectedId || "add-mode"}
//           show={showModal}
//           handleClose={() => {
//             setShowModal(false);
//             setSelectedId(null); // Clear the ID when closing
//           }}
//           onSuccess={() => refetch()}
//           mode={modalMode}
//           id={selectedId}
//         />
//       )}
//     </>
//   );
// };

// export default InquiryList;

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchInquiryList } from "../core/_requests";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import FilterDateRangePicker from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/DateRangePicker";
import { Title } from "@src/app/components/commomComponent/common/Title";
import AddInquiryModal from "./AddInquiryModal";

const InquiryList = () => {
  const { searchObj, setSearchParams } = useSearchObj();
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit" | "view">("add");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Fetch data from the backend
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["inquiries", searchObj],
    queryFn: async () => {
      const response = await fetchInquiryList(searchObj);
      // Mapping to ensure compatibility with ItemListTable
      return {
        success: response.success,
        data: {
          records: response.data?.records || response.data?.Records || [],
          total_Record_Count:
            response.data?.total_Record_Count ||
            response.data?.Total_Record_Count ||
            0,
        },
      };
    },
  });

  // UI Helper: Status Badges (Unsolved, Pending, Solved)
  const getStatusBadge = (status: number) => {
    switch (status) {
      case 1:
        return (
          <span className="badge badge-light-danger fw-bold">Unsolved</span>
        );
      case 2:
        return (
          <span className="badge badge-light-warning fw-bold">Pending</span>
        );
      case 3:
        return (
          <span className="badge badge-light-success fw-bold">Solved</span>
        );
      default:
        return <span className="badge badge-light-secondary">N/A</span>;
    }
  };

  const HEADER_DATA = [
    {
      title: "First Name",
      columnName: "firstName",
      id: "firstName",
      class: "min-w-120px",
    },
    {
      title: "Last Name",
      columnName: "lastName",
      id: "lastName",
      class: "min-w-120px",
    },
    {
      title: "Phone Number",
      columnName: "phoneNumber",
      id: "phone",
      class: "min-w-125px",
    },
    { title: "Email", columnName: "email", id: "email", class: "min-w-150px" },
    {
      title: "Company Name",
      columnName: "companyName",
      id: "company",
      class: "min-w-150px",
    },
    {
      title: "Product/Service",
      columnName: "productService",
      id: "service",
      class: "min-w-150px",
    },
    {
      title: "Description",
      columnName: "description",
      id: "desc",
      class: "min-w-200px",
    },
    {
      title: "Status",
      columnName: "status",
      id: "status",
      class: "min-w-100px",
      customRender: (item: any) => getStatusBadge(item.status),
    },
    {
      title: "Action",
      id: "action",
      class: "text-end min-w-100px",
      customRender: (item: any) => (
        <div className="d-flex justify-content-end flex-shrink-0 gap-2">
          <button
            className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
            onClick={() => {
              setSelectedId(item.id);
              setModalMode("edit");
              setShowModal(true);
            }}
          >
            <i className="fa-solid fa-pencil fs-3"></i>
          </button>
          <button
            className="btn btn-icon btn-bg-light btn-active-color-success btn-sm"
            onClick={() => {
              setSelectedId(item.id);
              setModalMode("view");
              setShowModal(true);
            }}
          >
            <i className="fa-solid fa-eye fs-3"></i>
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="d-flex flex-stack mb-5">
        <Title
          titleName="Inquiries"
          breadcrumbClass="d-none"
          backbtnClass="d-none"
        />
        <button
          className="btn btn-primary text-nowrap"
          onClick={() => {
            setSelectedId(null);
            setModalMode("add");
            setShowModal(true);
          }}
        >
          <i className="fa-solid fa-plus me-2"></i> Add Inquiry
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="card-header border-0 pt-6">
          <div className="card-title">
            <div className="d-flex align-items-center position-relative my-1">
              <i className="fa-solid fa-magnifying-glass position-absolute ms-4"></i>
              <input
                type="text"
                className="form-control form-control-solid w-250px ps-12"
                placeholder="Search Inquiries"
                onChange={(e) =>
                  setSearchParams({
                    ...searchObj,
                    Search: e.target.value,
                    PageNumber: "1",
                  })
                }
              />
            </div>
          </div>
          <div className="card-toolbar gap-3">
            <select
              className="form-select form-select-solid w-150px"
              onChange={(e) =>
                setSearchParams({
                  ...searchObj,
                  status: e.target.value,
                  PageNumber: "1",
                })
              }
              value={searchObj.status || ""}
            >
              <option value="">Select Status</option>
              <option value="1">Unsolved</option>
              <option value="2">Pending</option>
              <option value="3">Solved</option>
            </select>
            <FilterDateRangePicker
              rangeWithTime={false}
              placeHolder="Date Range"
            />
          </div>
        </div>
        <div className="card-body py-4">
          <ItemListTable
            title="Inquiry List"
            className="mb-5 mb-xl-8"
            headerData={HEADER_DATA}
            tableData={
              data || {
                success: true,
                data: { records: [], total_Record_Count: 0 },
              }
            }
            loading={isLoading}
            actionIcon={[]}
            addItem=""
            getListData={() => refetch()}
            updateItem={() => {}}
          />
        </div>
      </div>

      {showModal && (
        <AddInquiryModal
          key={selectedId || "add-mode"} // Force reset on mode change
          show={showModal}
          handleClose={() => {
            setShowModal(false);
            setSelectedId(null);
          }}
          onSuccess={() => refetch()}
          mode={modalMode}
          id={selectedId}
        />
      )}
    </>
  );
};

export default InquiryList;
