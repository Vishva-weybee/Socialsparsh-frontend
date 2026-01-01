import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import TableActions from "@src/app/components/commomComponent/social/listTable/TableActions";
import { PACKAGE_ADD, PACKAGE_MASTER } from "@src/app/helpers/RoutesConstant";
import { GET_SUBSCRIPTION_PLAN } from "@src/app/helpers/config";
import { customizeShowToastMessageSuccess } from "@src/app/helpers/helperFunction";
import { adminRelativePath } from "@src/app/helpers/relativePath";
import { useFetchSubscriptionPackagesQuery } from "@src/app/hooks/queries/common";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

import ReOrder from "./ReOrder";

const PackagesList = () => {
  const { data, isFetching, error, refetch } =
    useFetchSubscriptionPackagesQuery();

  const [modalData, setModalData] = useState(false);
  const mutation = useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) => {
      return axios.put(`${GET_SUBSCRIPTION_PLAN}/${id}/UpdateStatus`, {
        isActive: isActive,
      });
    },
    onSuccess: (res: any) => {
      customizeShowToastMessageSuccess(res.data.message);
      refetch();
    },
  });

  const HEADER_DATA = [
    {
      class: "min-w-100px",
      title: "Name",
      id: "NULL",
      columnName: "name",
    },
    {
      class: "min-w-100px",
      title: "Validity",
      id: "NULL",
      columnName: "validity",
    },
    {
      class: "min-w-100px",
      title: "Type",
      id: "NULL",
      columnName: "validityType",
    },
    {
      class: "min-w-100px",
      title: "Price",
      id: "NULL",
      columnName: "price",
    },
    {
      class: "min-w-100px",
      title: "Discounted Price",
      id: "NULL",
      columnName: "discountedPrice",
    },

    // ADD THIS NEW BLOCK:
    // {
    //   class: "min-w-100px",
    //   title: "Automation",
    //   id: "automation",
    //   columnName: "automation",
    //   // customRender: (data: any) => {
    //   //   return <span>{data.automation ?? "-"}</span>;
    //   // },
    //   customRender: (data: any) => {
    //     return (
    //       <span>
    //         {data.automation !== null && data.automation !== undefined
    //           ? data.automation
    //           : "-"}
    //       </span>
    //     );
    //   },
    // },
    {
      class: "min-w-125px",
      title: "Action",
      id: "NULL",
      style: { textAlign: "right" },
      customRender: (data: any, index: number) => {
        return (
          <TableActions
            data={data}
            key={index}
            onStatusChange={(id: number, isActive: boolean) => {
              mutation.mutate({ id, isActive });
            }}
            statusKey="isActive"
            editUrl={adminRelativePath(`${PACKAGE_MASTER}/${data.id}`)}
          />
        );
      },
    },
  ];

  return (
    <>
      {isFetching && <Loader fullScreen />}
      {!isFetching && (
        <ItemListTable
          className="card-lg mb-5 mb-xl-8"
          tableData={{
            data: {
              records: data?.data,
              total_Record_Count: data?.data?.length,
            },
            success: true,
          }}
          headerData={HEADER_DATA}
          title="Subscription Packages"
          titleStyle="flex-wrap"
          actionIcon={[]}
          updateItem={() => {}}
          getListData={() => {}}
          addItem={adminRelativePath(PACKAGE_ADD)}
          loading={isFetching}
          error={error}
          showFooter={false}
          extraButton={
            <div className="ms-5">
              <button
                className="btn btn-sm btn-info"
                onClick={() => {
                  setModalData(true);
                }}
              >
                Manage Sequence
              </button>
            </div>
          }
        />
      )}
      {modalData && (
        <ReOrder modalData={modalData} setModalData={setModalData} />
      )}
    </>
  );
};

export default PackagesList;
