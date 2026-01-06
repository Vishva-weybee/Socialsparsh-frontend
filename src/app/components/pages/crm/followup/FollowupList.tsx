// import React, { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { fetchFollowupList } from "../core/_requests";
// import { useSearchObj } from "@src/app/hooks/useSearchObj";
// import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
// import { Title } from "@src/app/components/commomComponent/common/Title";
// import moment from "moment";
// import AddFollowupModal from "../followup/AddFollowupModal";

// const FollowupList = () => {
//   const { searchObj, setSearchParams } = useSearchObj();
//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState<"add" | "edit" | "view" | "take">(
//     "add"
//   );

//   const { data, isLoading, refetch } = useQuery({
//     queryKey: ["followups", searchObj],
//     queryFn: () => fetchFollowupList(searchObj),
//   });

//   const HEADER_DATA = [
//     {
//       title: "First Name",
//       columnName: "firstName",
//       id: "firstName",
//       class: "min-w-120px",
//     },
//     {
//       title: "Last Name",
//       columnName: "lastName",
//       id: "lastName",
//       class: "min-w-120px",
//     },
//     {
//       title: "Phone",
//       columnName: "phoneNumber",
//       id: "phone",
//       class: "min-w-120px",
//     },
//     { title: "Email", columnName: "email", id: "email", class: "min-w-150px" },
//     {
//       title: "Company",
//       columnName: "companyName",
//       id: "company",
//       class: "min-w-150px",
//     },
//     {
//       title: "Product",
//       columnName: "productService",
//       id: "product",
//       class: "min-w-150px",
//     },
//     {
//       title: "Followup Date",
//       columnName: "followupDate",
//       id: "fDate",
//       class: "min-w-150px",
//       customRender: (item: any) => (
//         <b>{moment(item.followupDate).format("DD MMM YYYY, hh:mm A")}</b>
//       ),
//     },
//     {
//       title: "Notes",
//       columnName: "followupNote",
//       id: "notes",
//       class: "min-w-200px",
//     },
//     {
//       title: "Status",
//       id: "status",
//       class: "min-w-100px",
//       customRender: (item: any) => {
//         const map: any = {
//           1: { t: "Pending", c: "warning" },
//           2: { t: "Completed", c: "success" },
//           3: { t: "Rescheduled", c: "primary" },
//         };
//         const s = map[item.status] || { t: "N/A", c: "secondary" };
//         return (
//           <span className={`badge badge-light-${s.c} fw-bold`}>{s.t}</span>
//         );
//       },
//     },
//     {
//       title: "Action",
//       id: "action",
//       class: "text-end min-w-150px",
//       customRender: (item: any) => (
//         <div className="d-flex justify-content-end gap-2">
//           <button
//             className="btn btn-icon btn-bg-light btn-active-color-info btn-sm"
//             title="Take Follow-up"
//             onClick={() => {
//               setSelectedId(item.id);
//               setModalMode("take");
//               setShowModal(true);
//             }}
//           >
//             <i className="fa-solid fa-phone-volume fs-3"></i>
//           </button>
//           <button className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm">
//             <i className="fa-solid fa-pencil fs-3"></i>
//           </button>
//           <button className="btn btn-icon btn-bg-light btn-active-color-danger btn-sm">
//             <i className="fa-solid fa-trash fs-3"></i>
//           </button>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <>
//       <div className="d-flex flex-stack mb-5">
//         <Title
//           titleName="Follow Ups"
//           breadcrumbClass="d-none"
//           backbtnClass="d-none"
//         />
//         <button
//           className="btn btn-primary text-nowrap"
//           onClick={() => setShowModal(true)}
//         >
//           <i className="fa-solid fa-plus me-2"></i> Add Follow Up
//         </button>
//       </div>

//       <div className="card shadow-sm">
//         <div className="card-header border-0 pt-6">
//           <div className="card-title">
//             <div className="d-flex align-items-center position-relative my-1">
//               <i className="fa-solid fa-magnifying-glass position-absolute ms-4"></i>
//               <input
//                 type="text"
//                 className="form-control form-control-solid w-250px ps-12"
//                 placeholder="Search Follow-ups"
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
//         </div>
//         <div className="card-body py-4">
//           <ItemListTable
//             title="Followup List"
//             className="mb-5"
//             headerData={HEADER_DATA}
//             tableData={data || { success: true, data: { records: [] } }}
//             loading={isLoading}
//             actionIcon={[]}
//             addItem=""
//             getListData={() => refetch()}
//             updateItem={() => {}}
//           />
//         </div>
//       </div>

//       {showModal && (
//         <AddFollowupModal
//           show={showModal}
//           handleClose={() => setShowModal(false)}
//           onSuccess={() => refetch()}
//         />
//       )}
//     </>
//   );
// };

// export default FollowupList;
// function setSelectedId(id: any) {
//   throw new Error("Function not implemented.");
// }

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchFollowupList } from "../core/_requests";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { Title } from "@src/app/components/commomComponent/common/Title";
import moment from "moment";
import AddFollowupModal from "./AddFollowupModal";

const FollowupList = () => {
  const { searchObj, setSearchParams } = useSearchObj();
  const [showModal, setShowModal] = useState(false);

  // 1. Add these states to track the ID and Mode
  const [modalMode, setModalMode] = useState<"add" | "edit" | "view" | "take">(
    "add"
  );
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["followups", searchObj],
    queryFn: () => fetchFollowupList(searchObj),
  });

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
      title: "Phone",
      columnName: "phoneNumber",
      id: "phone",
      class: "min-w-120px",
    },
    { title: "Email", columnName: "email", id: "email", class: "min-w-150px" },
    {
      title: "Company",
      columnName: "companyName",
      id: "company",
      class: "min-w-150px",
    },
    {
      title: "Product",
      columnName: "productService",
      id: "product",
      class: "min-w-150px",
    },
    {
      title: "Followup Date",
      columnName: "followupDate",
      id: "fDate",
      class: "min-w-150px",
      customRender: (item: any) => (
        <b>{moment(item.followupDate).format("DD MMM YYYY, hh:mm A")}</b>
      ),
    },
    {
      title: "Notes",
      columnName: "followupNote",
      id: "notes",
      class: "min-w-200px",
    },
    {
      title: "Status",
      id: "status",
      class: "min-w-100px",
      customRender: (item: any) => {
        const map: any = {
          1: { t: "Pending", c: "warning" },
          2: { t: "Completed", c: "success" },
          3: { t: "Rescheduled", c: "primary" },
        };
        const s = map[item.status] || { t: "N/A", c: "secondary" };
        return (
          <span className={`badge badge-light-${s.c} fw-bold`}>{s.t}</span>
        );
      },
    },
    {
      title: "Action",
      id: "action",
      class: "text-end min-w-150px", // Increased width for 3 buttons
      customRender: (item: any) => (
        <div className="d-flex justify-content-end gap-2">
          {/* TAKE FOLLOWUP BUTTON */}
          <button
            className="btn btn-icon btn-bg-light btn-active-color-info btn-sm"
            title="Take Follow-up"
            onClick={() => {
              setSelectedId(item.id);
              setModalMode("take");
              setShowModal(true);
            }}
          >
            <i className="fa-solid fa-phone-volume fs-3"></i>
          </button>

          {/* EDIT BUTTON */}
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

          {/* VIEW BUTTON */}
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
          titleName="Follow Ups"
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
          <i className="fa-solid fa-plus me-2"></i> Add Follow Up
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
                placeholder="Search Follow-ups"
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
        </div>
        <div className="card-body py-4">
          <ItemListTable
            title="Followup List"
            className="mb-5"
            headerData={HEADER_DATA}
            tableData={data || { success: true, data: { records: [] } }}
            loading={isLoading}
            actionIcon={[]}
            addItem=""
            getListData={() => refetch()}
            updateItem={() => {}}
          />
        </div>
      </div>

      {showModal && (
        <AddFollowupModal
          key={selectedId || "add"} // Force component reset on ID change
          show={showModal}
          handleClose={() => {
            setShowModal(false);
            setSelectedId(null);
          }}
          onSuccess={() => refetch()}
          // 2. PASS THE REQUIRED PROPS HERE
          mode={modalMode}
          id={selectedId}
        />
      )}
    </>
  );
};

export default FollowupList;
