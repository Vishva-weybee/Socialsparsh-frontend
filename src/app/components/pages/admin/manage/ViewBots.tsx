import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";

import MyBotListCards from "../../bot/MyBot/MyBotListCards";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchBotLogTable } from "@src/app/services/admin/bot";
import { useEffect } from "react";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemsPerPage from "@src/app/components/commomComponent/social/pagination/ItemsPerPage";
import Pagination from "@src/app/components/commomComponent/common/Pagination";

type Props = {};
function ViewBots({}: Props) {
  const { searchObj } = useSearchObj();
  const [searchParam, setSearchParam] = useSearchParams();

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["bot_log"],
    queryFn: async () => fetchBotLogTable(searchObj),
    refetchOnWindowFocus: false,
  });
  useEffect(() => {
    refetch();
  }, [searchParam]);

  return (
    <div>
      <div className="card">
          <div className="d-flex justify-content-between align-items-center">
            <div className={`head4 ps-8 `}>Bots</div>
            <TableHeader rangePicker={true} />
          </div>
          <div className="card-body">
            {isPending || isFetching ? (
              <Loader fullScreen style={{ minHeight: "73vh" }} />
            ) : (
              <div className="row">
                {data?.data?.records.map((bot: any) => (
                  <div className="col-xl-4 col-md-6 mb-6" key={bot.id}>
                    <MyBotListCards bot={bot} />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="d-flex flex-row justify-content-between card-footer border-0 pt-0">
            <ItemsPerPage
              handleClick={(perPage: string) => {
                setSearchParam({
                  ...searchObj,
                  PageNumber: "1",
                  pagesize: perPage,
                });
              }}
              pageSize={searchObj.pagesize}
            />

            <Pagination
              total_Record_Count={data?.data?.total_Record_Count || 0}
              itemsPerPage={Number(searchObj.pagesize) || 10}
              details={data?.data}
              parentClassName=" "
              handlePagination={() => {}}
            />
          </div>
        </div>
    </div>
  );
}

export default ViewBots;
