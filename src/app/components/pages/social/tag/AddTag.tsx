import { FC, useEffect } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import { adminRelativePath } from "../../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TAG_LIST_NEW,
} from "../../../../helpers/RoutesConstant";
import {
  addTag,
  getTag,
  updateTag,
} from "../../../../reducers/socialReducers/tag/tagAction";
import Loader from "../../../commomComponent/common/Loader";
import { Title } from "../../../commomComponent/common/Title";
import AddTagForm from "./AddTagForm";

const FORM_DATA = [
  {
    label: "Tag Name",
    type: "text",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "Tag name",
    value: "",
    id: "name",
    name: "Name",
  },
  {
    label: "Tag Image",
    type: "file",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "Insert Image",
    value: "",
    id: "TagImage",
    name: "TagImage",
  },
];

type props = {
  addTagDispatch: Function;
  tagInfo: any;
  updateTagData: Function;
  getTagData: Function;
  addTagRes: string;
  updateTagRes: string;
};

const AddTag: FC<props> = ({
  addTagDispatch,
  updateTagData,
  getTagData,
  tagInfo,
  addTagRes,
  updateTagRes,
}) => {
  const params = useParams();

  useEffect(() => {
    async function getData() {
      if (params && params.id) {
        await getTagData(params.id);
      }
    }
    getData();
  }, []);
  if (params.id && tagInfo.loading) {
    return <Loader fullScreen />;
  }
  return (
    <>
      {params.id && tagInfo.error && <ErrorMessage err={tagInfo.error} />}

      {(params.id ? tagInfo.tag.success : true) && (
        <div className="app-container container-xxl">
          {/* <div className="pb-4">
            <span className="head3">{params.id ? "Update Tag" : "New Tag"}</span>
            <Breadcrumbs />
          </div> */}
          <Title
            titleName={`${params.id ? "Update Tag" : "New Tag"}`}
            breadcrumbClass="d-none"
            path={adminRelativePath(`${SOCIAL_TAG_LIST_NEW}`)}
          />
          {/* <div className="card-body container-xl  form-component-parent shadow">
            <div className="form-inside card"> */}
          <div id="kt_account_profile_details" className="card collapse show">
            <AddTagForm
              updateTagData={updateTagData}
              addTagDispatch={addTagDispatch}
              tagData={params.id && tagInfo.tag.data}
              params={params}
              FORM_DATA={FORM_DATA}
              submitRes={params.id ? updateTagRes : addTagRes}
            />
          </div>
          {/* </div>
          </div> */}
        </div>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    tagInfo: state.getTagReducer,
    addTagRes: state.tagReducer.error,
    updateTagRes: state.updateTagReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addTagDispatch: (data: object, callback: Function) =>
      dispatch(addTag(data, callback)),
    getTagData: (id: number) => dispatch(getTag(id)),
    updateTagData: (formData: object, id: number, callback: Function) =>
      dispatch(updateTag(formData, id, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddTag);
