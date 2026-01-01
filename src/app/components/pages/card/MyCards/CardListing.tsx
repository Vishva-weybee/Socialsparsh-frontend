import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import { cardRelativePath } from "../../../../helpers/relativePath";
import { CREATE_CARD } from "../../../../helpers/RoutesConstant";
import { viewCardData } from "../../../../reducers/cardReducers/cardAction";
import Loader from "../../../commomComponent/common/Loader";
import { Title } from "../../../commomComponent/common/Title";
import { CardsView } from "./CardsView";
import { NoDataFound } from "../../../commomComponent/common/NoDataFound";
import { ITEMS_PER_PAGE_CARD } from "@src/app/helpers/GlobalConstants";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { CardLog } from "@src/app/services/admin/card";

const CardListing = () => {
  const dispatch = useAppDispatch();
  const { data: cardList, loading: cardListLoading } = useAppSelector(
    (state: any) => state.cardListReducer
  );

  const navigate = useNavigate();
  const { searchObj } = useSearchObj();

  useEffect(() => {
    if (searchObj) {
      dispatch(viewCardData(searchObj));
    }
  }, [searchObj]);

  if (cardListLoading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="my-bot app-container container-xxl">
      <Title
        titleName="My Cards"
        breadcrumbClass="d-none"
        backbtnClass="d-none"
      >
        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate(cardRelativePath(CREATE_CARD))}
        >
          <KTSVG
            path="/media/icons/duotune/arrows/arr075.svg"
            className="svg-icon-2"
          />
          Create New Card
        </button>
      </Title>
      {cardList?.records?.length == 0 ? (
        <NoDataFound dataName={"Cards"} />
      ) : (
        <>
          <div className="row">
            {cardList?.records?.map((card: CardLog) => (
              <div className="col-xl-4 col-md-6 mb-6" key={card.id}>
                <CardsView card={card} />
              </div>
            ))}
          </div>

          <Pagination
            total_Record_Count={cardList?.total_Record_Count}
            itemsPerPage={ITEMS_PER_PAGE_CARD}
          />
        </>
      )}
    </div>
  );
};

export default CardListing;
