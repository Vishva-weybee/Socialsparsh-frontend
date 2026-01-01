import { FC, useEffect } from "react";
import {
  fetchActiveCategory,
  fetchUiImages,
} from "../../../../../reducers/socialReducers/ui/uiAction";
import CardComponent from "./cardComponent";
import Loader from "../../../../commomComponent/common/Loader";
import ErrorMessage from "../../../../../helpers/ErrorMessage";
import { useAppDispatch, useAppSelector } from "../../../../../hooks/hook";

export interface Props {}
const MainComponent: FC<Props> = () => {
  const dispatch = useAppDispatch();
  const { imagesPath, loading, error } = useAppSelector(
    (state: any) => state.UpcomingEventsReducer
  );
  const categoryLoading = useAppSelector(
    (state: any) => state.CategoryListingReducer.loading
  );
  const categoryArr = useAppSelector(
    (state: any) => state.CategoryListingReducer.categoryArr
  );
  useEffect(() => {
    dispatch(fetchActiveCategory());
    dispatch(fetchUiImages());
  }, []);

  if (loading || categoryLoading) return <Loader fullScreen={true} />;
  if (error) return <ErrorMessage err={error} />;
  return (
    <div className="px-0 container-fluid">
      {/* <CategoryListing categoryArr={categoryArr} /> */}
      {imagesPath.success && (
        <>
          {imagesPath?.data?.map((category: any, index: any) => {
            return (
              <CardComponent
                template={category}
                key={index}
                isMyTemplate={index === 0}
              />
            );
          })}
        </>
      )}
    </div>
  );
};

export default MainComponent;
