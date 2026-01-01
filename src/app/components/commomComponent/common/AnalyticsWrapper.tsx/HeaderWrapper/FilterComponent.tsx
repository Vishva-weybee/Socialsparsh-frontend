import { MenuComponent } from "@src/_metronic/assets/ts/components";
import { useEffect, useMemo, useState } from "react";
import { KTSVG } from "@src/_metronic/helpers";
import { useSearchParams } from "react-router-dom";
import { getSearchParameter } from "@src/app/helpers/helperFunction";

const FilterComponent = () => {
  const [filter, setFilter] = useState({ isLead: false, platform: "all" });
  const [searchParams, setSearchParams] = useSearchParams();

  const searchObj = useMemo(
    () => getSearchParameter(searchParams),
    [searchParams]
  );

  useEffect(()=>{
    setFilter({
      isLead: searchObj.isLead === "true" ? true : false,
      platform: searchObj.platform,
    });
  }, [searchParams]);

  useEffect(() => {
    MenuComponent.reinitialization();
  }, []);

  const resetFilter = () => {
    setSearchParams({
      ...searchObj,
      PageNumber: "1",
      platform: "all",
      isLead: "false",
    });

    setFilter({ isLead: false, platform: "all" });
  };

  const filterData = () => {
    setSearchParams({
      ...searchObj,
      PageNumber: "1",
      platform: filter.platform,
      isLead: `${filter.isLead}`,
    });
    setFilter({ isLead: filter.isLead, platform: filter.platform });
  };

  return (
    <>
      <button
        // disabled={isLoading}
        type="button"
        className="d-flex btn btn-light-primary"
        data-kt-menu-trigger="click"
        data-kt-menu-placement="bottom-end"
      >
        <KTSVG
          path="/media/icons/duotune/general/gen031.svg"
          className="svg-icon-2"
        />
        Filter
      </button>

      <div
        className="menu menu-sub menu-sub-dropdown w-300px w-md-325px"
        data-kt-menu="true"
      >
        <div className="px-7 py-5">
          <div className="fs-5 text-dark fw-bolder">Filter Options</div>
        </div>

        <div className="separator border-gray-200"></div>

        <div className="px-7 py-5" data-kt-user-table-filter="form">
          <div className="mb-10">
            <label className="form-label fs-6 fw-bold">Platform</label>
            <select
              className="form-select form-select-solid fw-bolder"
              data-kt-select2="true"
              data-placeholder="Select option"
              data-allow-clear="true"
              data-kt-user-table-filter="role"
              data-hide-search="true"
              onChange={(e) => {
                setFilter({ ...filter, platform: e.target.value });
              }}
              value={filter.platform}
            >
              <option value="all">All</option>
              <option value="web">Website</option>
              <option value="whatsapp">Whatsapp</option>
            </select>
          </div>

          <div className="mb-10">
            <label className="form-label fs-6 fw-bold">Leads</label>

            <div className="form-check form-switch form-switch-sm form-check-custom form-check-solid">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                name="notifications"
                // defaultChecked={false}
                onChange={(e: any) => {
                  setFilter({ ...filter, isLead: e.target.checked });
                }}
                checked={filter.isLead}
                id="leads"
              ></input>
              <label className="form-check-label" htmlFor="leads">
                {filter.isLead ? "Enabled" : "Enable"}
              </label>
            </div>
          </div>

          <div className="d-flex justify-content-end">
            <button
              type="button"
              //   disabled={isLoading}
              onClick={resetFilter}
              className="btn btn-light btn-sm btn-active-light-primary fw-bold me-2 px-6"
              data-kt-menu-dismiss="true"
              data-kt-user-table-filter="reset"
            >
              Reset
            </button>
            <button
              //   disabled={isLoading}
              type="button"
              onClick={filterData}
              className="btn btn-primary btn-sm fw-bold px-6"
              data-kt-menu-dismiss="true"
              data-kt-user-table-filter="filter"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export { FilterComponent };
