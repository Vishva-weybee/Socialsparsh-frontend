import { getUpdatesAction } from "../../../../reducers/cmsReducers/latestUpdates/updatesAction";
import { connect } from "react-redux";
import { useEffect, useMemo } from "react";
import {
  PLACEHOLDER_IMAGE,
  getPostStatus,
  getSearchParameter,
  searchparam,
} from "../../../../helpers/helperFunction";
import Image from "../../social/image/Image";
import Loader from "../../common/Loader";
import { cmsRelativePath } from "../../../../helpers/relativePath";
import {
  CMS_ADD_LATEST_UPDATES,
  CMS_LATEST_UPDATES_BY_ID,
} from "../../../../helpers/RoutesConstant";
import { Link, useSearchParams } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import { NoDataFound } from "../../common/NoDataFound";
import { Title } from "../../common/Title";

import { ITEMS_PER_PAGE_POST_UPDATE } from "@src/app/helpers/GlobalConstants";
import Pagination from "../../common/Pagination";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

interface props {
  getUpdates: Function;
  error: any;
  loading: boolean;
  updates: any;
}

const LatestUpdates = ({ getUpdates, error, loading, updates }: props) => {
  const { searchObj } = useSearchObj();
  useEffect(() => {
    if (searchObj) {
      getUpdates(searchObj);
    }
  }, [searchObj]);

  if (loading || updates === "") {
    return <Loader fullScreen />;
  }

  if ([...updates.posts?.records, ...updates.schedulePost].length === 0) {
    return (
      <div className="container-xxl app-container">
        <Title titleName="My Updates" backbtnClass="d-none">
          <Link
            to={cmsRelativePath(CMS_ADD_LATEST_UPDATES)}
            className="d-flex justify-content-center"
          >
            <button className="btn btn-sm btn-primary">
              <KTSVG
                path="/media/icons/duotune/arrows/arr075.svg"
                className="svg-icon-3"
              />
              Add Update
            </button>
          </Link>
        </Title>
        <NoDataFound dataName="Updates" />
      </div>
    );
  }

  return (
    <div className="container-xxl app-container">
      <Title
        titleName={
          updates.schedulePost?.length ? "Schedule Updates" : "My Updates"
        }
        backbtnClass="d-none"
      >
        <Link
          to={cmsRelativePath(CMS_ADD_LATEST_UPDATES)}
          className="d-flex justify-content-center"
        >
          <button className="btn btn-sm btn-primary">
            <KTSVG
              path="/media/icons/duotune/arrows/arr075.svg"
              className="svg-icon-3"
            />
            Add Update
          </button>
        </Link>
      </Title>

      {updates?.schedulePost?.length > 0 && (
        <>
          {/* <div className="pb-3">
            <span className="head4">Scheduled Posts</span>
          </div> */}
          <div className="row g-5 g-xl-6">
            {updates.schedulePost?.map((post: any, index: any) => {
              return (
                <div
                  className="col-xl-3 col-md-4 col-sm-4 col-6 mt-6"
                  key={index}
                >
                  <div className="card card-flush">
                    <Link
                      to={cmsRelativePath(
                        `${CMS_LATEST_UPDATES_BY_ID}/${post.id}`
                      )}
                      className="p-sm-3 p-2 border border-2 border-gray-300 border-hover rounded-3 shadow-sm min-h-lg-325px min-h-200px"
                    >
                      <div className="d-flex flex-column  justify-content-between mb-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-semibold text-muted fs-8">
                            {/* {convertToLocalTime(post.postDate)} */}
                            {post.postDate}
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

                      <Image
                        errorPath={PLACEHOLDER_IMAGE}
                        path={post.postImage}
                        className={" w-100"}
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {updates.posts?.records.length > 0 && (
        <>
          {updates.schedulePost.length ? (
            <div className="pb-3 pt-5">
              <span className="head4">My Updates</span>
            </div>
          ) : null}
          <div className="row g-5 g-xl-6">
            {updates.posts?.records?.length
              ? updates.posts?.records?.map((post: any, index: any) => {
                  return (
                    <div
                      className="col-xl-3 col-md-4 col-sm-4 col-6 mt-6"
                      key={index}
                    >
                      <div className="card card-flush">
                        <Link
                          to={cmsRelativePath(
                            `${CMS_LATEST_UPDATES_BY_ID}/${post.id}`
                          )}
                          className="p-sm-3 p-2 border border-2 border-gray-300 border-hover rounded-3 shadow-sm min-h-lg-325px min-h-200px"
                        >
                          <div className="d-flex flex-column  justify-content-between mb-2">
                            <div className="d-flex justify-content-between align-items-center">
                              <span className="fw-semibold text-muted fs-8">
                                {/* {convertToLocalTime(post.postDate)} */}
                                {post.postDate}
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

                          <Image
                            errorPath={PLACEHOLDER_IMAGE}
                            path={post.postImage}
                            className={" w-100"}
                          />
                        </Link>
                      </div>
                    </div>
                  );
                })
              : null}
          </div>
        </>
      )}

      <Pagination
        total_Record_Count={updates?.posts?.total_Record_Count}
        itemsPerPage={ITEMS_PER_PAGE_POST_UPDATE}
        parentClassName="pt-8"
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    updates: state.getUpdatesReducer.updates,
    loading: state.getUpdatesReducer.loading,
    error: state.getUpdatesReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getUpdates: (searchObj: searchparam) =>
      dispatch(getUpdatesAction(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LatestUpdates);
