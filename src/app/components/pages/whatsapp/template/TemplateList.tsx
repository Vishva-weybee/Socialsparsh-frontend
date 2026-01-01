import { KTCard, KTSVG } from '@src/_metronic/helpers';
import { TableHeader } from '@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader';
import Loader from '@src/app/components/commomComponent/common/Loader';
import LoadingModal from '@src/app/components/commomComponent/common/Modals/LoadingModal';
import Pagination from '@src/app/components/commomComponent/common/Pagination';
import { Title } from '@src/app/components/commomComponent/common/Title';
import ItemListTable from '@src/app/components/commomComponent/social/listTable/ItemListTable'
import ItemListTableBody from '@src/app/components/commomComponent/social/listTable/ItemListTableBody';
import ItemListTableHeader from '@src/app/components/commomComponent/social/listTable/ItemListTableHeader';
import { ADD, ANALYTICS_PER_PAGE } from '@src/app/helpers/GlobalConstants';
import { searchparam, showToastMessageFailure, showToastMessageSuccess } from '@src/app/helpers/helperFunction';
import { whatsAppRelativePath } from '@src/app/helpers/relativePath';
import { ADD_WHATSAPP_TEMPLATE, INSIGHTS } from '@src/app/helpers/RoutesConstant';
import { useSearchObj } from '@src/app/hooks/useSearchObj';
import { getRegisteredTemplateAction, syncRegisteredTemplateAction } from '@src/app/reducers/whatsappReducers/messageTemplateReducer/messageTemplateAction';
import { template } from 'lodash';
import { useEffect } from 'react';
import { connect } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';


interface Props {
  getRegisteredTemplate: Function;
  TemplateListData: any;
  TemplateLoading: any;
  error?: any;
  syncWhatsappRegisteredTemplate: Function;
  syncTemplatesLoading : boolean;
}

const TemplateList = ({
  getRegisteredTemplate,
  TemplateListData,
  TemplateLoading,
  syncWhatsappRegisteredTemplate,
  error,
  syncTemplatesLoading
}: Props) => {

  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const location = useLocation();

  useEffect(() => {
    getRegisteredTemplate({ ...searchObj });
  }, [searchObj]);

  const HEADER_DATA = [
    {
      class: "min-w-100px w-20",
      title: "Template Name",
      id: "name",
      columnName: "name",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.name}
        </div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Category",
      id: "category",
      columnName: "category",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.category}
        </div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Language",
      id: "language",
      columnName: "language",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.language}
        </div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Created Date",
      id: "createdDate",
      columnName: "createdDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.createdDateFormatted}
        </div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Status",
      id: "NULL",
      columnName: "status",
      customRender: (data: any, index: number) => {
        return (
          <>
            {data.status === "REJECTED" && (
              <span className="fs-7 badge badge-light-danger"> {data.status} </span>
            )}
            {data.status === "PENDING" && (
              <span className="fs-7 badge badge-light-warning"> {data.status} </span>
            )}
            {data.status === "APPROVED" && (
              <span className="fs-7 badge badge-light-success">{data.status}</span>
            )}
            {data.status === "DISCONNECTED" && (
              <span className="fs-7 badge badge-light-secondary"> {data.status} </span>
            )}
          </>
        );
      },
    },
  ];


  const handleSorting = async (e: any) => {
    if (e.target.id !== "NULL") {
      {
        let orderby = searchParams.get("SortType") || "Asc";
        setSearchParams({
          ...searchObj,
          PageNumber: "1",
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      }
    }
  };

  const syncTemplate = () => {
    const callback = (error: any) => {
      if (error) {
        showToastMessageFailure(error?.response?.data?.error?.errorMessage || error.message || 'Failed to sync template');
      } else {
        showToastMessageSuccess('Template synced successfully');
        getRegisteredTemplate({ ...searchObj });
      }
    }
    syncWhatsappRegisteredTemplate(callback);
  }

  const ExtraButton = () => {
    return (
      <div className='d-flex justify-content-end gap-3 gap-lg-5 h-100'>
        {/*For refetch and get the latest new template to sync with new template */}
        <div onClick={() => syncTemplate()} className='btn btn-sm btn-primary m-auto'>
          <KTSVG
            path="/media/icons/duotune/arrows/arr029.svg"
            className="svg-icon svg-icon-2"
          />
          Sync
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="app-container container-xxl">
        <Title
          titleName={`Templates`}
          backbtnClass='d-none'
        >
          <div className='d-flex justify-content-end gap-3 gap-md-5 h-100'>
            <Link to={whatsAppRelativePath(ADD_WHATSAPP_TEMPLATE)} className="btn btn-sm btn-primary">
              <>
                <KTSVG
                  path="/media/icons/duotune/arrows/arr075.svg"
                  className="svg-icon-2"
                />
                Add Template
              </>
            </Link>
            <ExtraButton />
          </div>
        </Title>

        <KTCard>
          <TableHeader />
          {TemplateLoading ? (
            <Loader />
          ) : (
            <>
              {TemplateListData?.data?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={HEADER_DATA}
                    tableData={TemplateListData}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={error}
                    loading={TemplateLoading}
                  />

                  <Pagination
                    total_Record_Count={TemplateListData?.data?.total_Record_Count}
                    itemsPerPage={ANALYTICS_PER_PAGE}
                    details={TemplateListData?.data}
                    parentClassName=" "
                    handlePagination={() => { }}
                  />
                </>
              ) : (
                <div className="text-gray-600 fw-bold fs-3 p-8 text-center">
                  No Data Available
                </div>
              )}
            </>
          )}
        </KTCard >
      </div >

      <LoadingModal show={syncTemplatesLoading} loadingText={"Syncing..."} />
    </>
  )
}

const mapStateToProps = (state: any) => ({
  TemplateLoading: state.whatsAppTemplateReducer.loading,
  error: state.whatsAppTemplateReducer.error,
  TemplateListData: state.whatsAppTemplateReducer.data,
  syncTemplatesLoading: state.messageTemplateSyncReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  getRegisteredTemplate: (searchObj: searchparam) =>
    dispatch(getRegisteredTemplateAction(searchObj)),
  syncWhatsappRegisteredTemplate: (callback?: Function) =>
    dispatch(syncRegisteredTemplateAction(callback)),
});

export default connect(mapStateToProps, mapDispatchToProps)(TemplateList);
