import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import Image from "@src/app/components/commomComponent/social/image/Image";
import ItemsPerPage from "@src/app/components/commomComponent/social/pagination/ItemsPerPage";
import {
  PLACEHOLDER_IMAGE,
  getPostStatus,
  replaceImage,
} from "@src/app/helpers/helperFunction";
import { adminRelativePath } from "@src/app/helpers/relativePath";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { fetchAllUsersPosts } from "@src/app/services/admin/post";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import isEmpty from "../helper";

type Props = { isWeb: boolean };

function ViewPosts({ isWeb }: Props) {
  const { searchObj , setSearchParams , searchParams } = useSearchObj();
  const [searchParam, setSearchParam] = useSearchParams();
  const [isPaidPlanPost , setIsPaidPlanPost] = useState<boolean>(true);

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: [isWeb ? "update_log" : "post_log"],
    queryFn: async () =>
      fetchAllUsersPosts({ searchObj: searchObj, isWeb: isWeb }),
    refetchOnWindowFocus: false,
  });
  
  useEffect(() => {
    if(!isEmpty(searchObj)){
      refetch();
    }
  }, [searchParam]);

  return (
    <div>
      <div className="card">
          <div className="d-flex justify-content-between align-items-center">
            <div className={`head4 ps-8 `}>
              {isWeb ? "Web Updates" : "Posts"}
            </div>
            <div className="d-flex justify-content-end align-items-center gap-3 pe-8">
              <div>
                <div className="form-check form-check-solid form-check-custom form-switch">
                  <span style={{ paddingRight: '5px' }} className="">
                    <span style={{ paddingRight: '5px', fontWeight: 'bold', textWrap: 'nowrap' }}>Active User</span>
                  </span>
                  <input
                    type="checkbox"
                    className="form-check-input w-sm-40px h-sm-23px w-35px h-25px cursor-pointer"
                    id="googleswitch"
                    name={`isActiveUserPost`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSearchParams({
                        ...searchObj,
                        isPaidPlanPost: !isPaidPlanPost,
                      })
                      setIsPaidPlanPost(!isPaidPlanPost)
                    }}
                    checked={isPaidPlanPost}
                  />
                </div>
              </div>
              <TableHeader rangePicker={true} />
            </div>
          </div>
          <div className="card-body">
            {isPending || isFetching ? (
              <Loader fullScreen style={{ minHeight: "73vh" }} />
            ) : (
              <div className="row gap-5 justify-content-start">
                {data?.data?.records.map((post:any, index) => (
                  <div className="col-auto p-0" key={index}>
                    <div
                      className="card"
                      style={{ minWidth: 285, maxWidth: 285 }}
                    >
                      <Link
                        to={adminRelativePath(
                          `manage/${isWeb ? "web" : "post"}/${post.id}`
                        )}
                        className="p-sm-3 p-2 border border-2 border-gray-300 border-hover rounded-3 shadow-xs"
                      >
                        <div className="d-flex flex-column  justify-content-between mb-2">
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fw-bold bold fs-4 d-inline-block text-truncate">
                              {post.companyName}
                            </span>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fw-semibold text-muted fs-8">
                              {moment(post.date, "DD/MM/YYYY hh:mm A").format("DD/MM/YYYY HH:mm") === moment().format("DD/MM/YYYY HH:mm") ? "Best Time" : post.date}
                            </span>
                            <div>
                              <span
                                className={`fs-8 badge badge-light-${
                                  getPostStatus(post.status).class
                                }`}
                              >
                                {getPostStatus(post.status).display}
                              </span>
                            </div>
                          </div>
                        </div>
                       {/* Media type 0 means it is image */}
                        {post.mediaType == '0'? (
                              <Image
                                className={"border w-100 object-fit-cover"}
                                errorPath={PLACEHOLDER_IMAGE}
                                path={post.postImage}
                              />
                            ) : (
                              <video
                                onMouseOver={(e: any) => e?.target?.play()} 
                                onMouseLeave={(e: any) => e?.target?.pause()}
                                src={`${post.postImage}#t=0.1`}
                                preload="metadata"
                                className="fit-video"
                                muted
                                onError={(err: any) => replaceImage(err)}
                              />
                            )}
                      </Link>
                    </div>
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

export default ViewPosts;
