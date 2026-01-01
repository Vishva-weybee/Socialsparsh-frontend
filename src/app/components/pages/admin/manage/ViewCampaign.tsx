import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemsPerPage from "@src/app/components/commomComponent/social/pagination/ItemsPerPage";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { CampaignCard } from "../../campaign/CampaignCard";
import { fetchCampLogTable } from "@src/app/services/admin/campaign";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import { GetCardLink } from "../../card/LinkComponents/GetCardLink";

type Props = {};
function ViewCampaign({ }: Props) {
  const { searchObj } = useSearchObj();
  const [searchParam, setSearchParam] = useSearchParams();

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["camp_log"],
    queryFn: async () => fetchCampLogTable(searchObj),
    refetchOnWindowFocus: false,
  });
  useEffect(() => {
    refetch();
  }, [searchParam]);

  const [link, setLink] = useState<{
    isOpen: boolean;
    link: string;
    name: string;
  }>({
    isOpen: false,
    link: "",
    name: "",
  });
  
  const handleLinks = (link: string, name: string) => {
    setLink({ isOpen: true, link: link, name: name });
  };

  return (
    <>
      <div>
        <div className="card">
            <div className="d-flex justify-content-between align-items-center">
              <div className={`head4 ps-8 `}>Campaigns</div>
              <TableHeader rangePicker={true} />
            </div>
            <div className="card-body">
              {isPending || isFetching ? (
                <Loader fullScreen style={{ minHeight: "73vh" }} />
              ) : (
                <div className="row">
                  {data?.data?.records.map((campaign: any) => (
                    <div className="col-xl-4 col-md-6 mb-6" key={campaign.id}>
                      <CampaignCard
                        campaign={campaign}
                        handleQrCode={() => { }}
                        handleLink={handleLinks}
                        handleDelete={() => { }}
                        setIsEditable={() => { }}
                      />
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
                handlePagination={() => { }}
              />
            </div>
          </div>
        </div>
      {/* Link Modal */}
      <CanvasModal
        show={link.isOpen}
        onHide={() => setLink({ ...link, isOpen: false })}
        isButtons={false}
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            <div className="d-flex align-items-start flex-column">
              <span className="head4">{link.name}</span>
              <span className="fs-6 fw-semibold text-muted">
                Copy the link of your Campaign
              </span>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          <GetCardLink
            htmlLink={`${link.link}`}
          />
        </Modal.Body>
      </CanvasModal>
    </>
  );
}

export default ViewCampaign;
