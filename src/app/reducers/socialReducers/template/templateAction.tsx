import {
  customizeShowToastMessageError,
  customizeShowToastMessageSuccess,
  getFormData,
  showToastMessageFailure,
  showToastMessageSuccess,
} from "../../../helpers/helperFunction";
import { searchparam } from "../../../helpers/helperFunction";
import { adminRelativePath } from "../../../helpers/relativePath";
import {
  SOCIAL_FRAME_LIST_NEW,
  SOCIAL_HOME_NEW,
  SOCIAL_TEMPLATE_FRAMES,
  SOCIAL_TEMPLATE_LIST_NEW,
} from "../../../helpers/RoutesConstant";
import {
  ADD_FRAME_LAYOUT_FAILURE,
  ADD_FRAME_LAYOUT_REQUEST,
  ADD_FRAME_LAYOUT_SUCCESS,
  ADD_TEMPLATE_FAILURE,
  ADD_TEMPLATE_REQUEST,
  ADD_TEMPLATE_SUCCESS,
  ASSIGN_FRAME_FAILURE,
  ASSIGN_FRAME_REQUEST,
  ASSIGN_FRAME_SUCEESS,
  GET_ACTIVE_CATEGORY_FAILURE,
  GET_ACTIVE_CATEGORY_REQUEST,
  GET_ACTIVE_CATEGORY_SUCCESS,
  GET_ACTIVE_SUB_CATEGORY_FAILURE,
  GET_ACTIVE_SUB_CATEGORY_REQUEST,
  GET_ACTIVE_SUB_CATEGORY_SUCCESS,
  GET_ACTIVE_TAG_FAILURE,
  GET_ACTIVE_TAG_REQUEST,
  GET_ACTIVE_TAG_SUCCESS,
  GET_ALL_COLOURS_FAILURE,
  GET_ALL_COLOURS_REQUEST,
  GET_ALL_COLOURS_SUCCESS,
  GET_ALL_LANGUAGE_FAILURE,
  GET_ALL_LANGUAGE_REQUEST,
  GET_ALL_LANGUAGE_SUCCESS,
  GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_FAILURE,
  GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_REQUEST,
  GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
  GET_FONT_FAILURE,
  GET_FONT_REQUEST,
  GET_FONT_SUCCESS,
  GET_FRAME_FAILURE,
  GET_FRAME_REQUEST,
  GET_FRAME_SUCCESS,
  GET_NFC_FONT_FAILURE,
  GET_NFC_FONT_REQUEST,
  GET_NFC_FONT_SUCCESS,
  GET_NFC_FRAME_FAILURE,
  GET_NFC_FRAME_REQUEST,
  GET_NFC_FRAME_SUCCESS,
  GET_NFC_TEMPLATE_LAYOUT_BY_ID_FAILURE,
  GET_NFC_TEMPLATE_LAYOUT_BY_ID_REQUEST,
  GET_NFC_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
  GET_SELECTED_SUBCATEORY_FAILURE,
  GET_SELECTED_SUBCATEORY_REUEST,
  GET_SELECTED_SUBCATEORY_SUCCESS,
  GET_TEMPLATE_FAILURE,
  GET_TEMPLATE_FIELD_TYPE_FAILURE,
  GET_TEMPLATE_FIELD_TYPE_REQUEST,
  GET_TEMPLATE_FIELD_TYPE_SUCCESS,
  GET_TEMPLATE_LAYOUT_BY_ID_FAILURE,
  GET_TEMPLATE_LAYOUT_BY_ID_REQUEST,
  GET_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
  GET_TEMPLATE_LAYOUT_REQUEST,
  GET_TEMPLATE_LAYOUT_SUCCESS,
  GET_TEMPLATE_REQUEST,
  GET_TEMPLATE_SUCCESS,
  POST_FRAME_IMAGE_FAILURE,
  POST_FRAME_IMAGE_REQUEST,
  POST_FRAME_IMAGE_SUCEESS,
  NFC_FRAME_IMAGE_FAILURE,
  NFC_FRAME_IMAGE_REQUEST,
  NFC_FRAME_IMAGE_SUCEESS,
  UPDATE_FRAME_LAYOUT_FAILURE,
  UPDATE_FRAME_LAYOUT_REQUEST,
  UPDATE_FRAME_LAYOUT_SUCCESS,
  UPDATE_TEMPLATE_FAILURE,
  UPDATE_TEMPLATE_LAYOUT_FAILURE,
  UPDATE_TEMPLATE_LAYOUT_REQUEST,
  UPDATE_TEMPLATE_LAYOUT_SUCCESS,
  UPDATE_TEMPLATE_REQUEST,
  UPDATE_TEMPLATE_STATUS_FAILURE,
  UPDATE_TEMPLATE_STATUS_REQUEST,
  UPDATE_TEMPLATE_STATUS_SUCCESS,
  UPDATE_TEMPLATE_SUCCESS,
  VIEW_TEMPLATE_FAILURE,
  VIEW_TEMPLATE_REQUEST,
  VIEW_TEMPLATE_SUCCESS,
  NFC_CARD_DOWNLOAD_REQUEST,
  NFC_CARD_DOWNLOAD_FAILURE,
  NFC_CARD_DOWNLOAD_SUCCESS,
  NFC_FRAME_DELETE_REQUEST,
} from "../actionTypes";
import {
  addFrameLayoutService,
  addTemplateService,
  assignFrameService,
  assignUserFrameService,
  DeleteNFCFrameService,
  downloadNFCFrameService,
  getActiveCategoryService,
  getActiveSubCategoryService,
  getActiveTagService,
  getActiveTemplateLayoutService,
  getAllColoursService,
  getAllLanguagesService,
  getDownloadedTemplateLayoutBYIdService,
  getFontService,
  getFrameListService,
  getNFCFontService,
  getNFCFrameListService,
  getNFCTemplateLayoutBYIdService,
  getSelectedSubCategoryService,
  getTemplateLayoutBYIdService,
  getTemplateLayoutService,
  getTemplateService,
  postFrameImageService,
  postFrameLayoutDataService,
  postNFCFrameImageService,
  postNFCFrameLayoutDataService,
  updateFrameLayoutService,
  // updateTemplateLayoutService,
  updateTemplateService,
  updateTemplateStatusService,
  viewTemplateService,
} from "./templateService";
import { getTemplateFieldTypeService } from "../templateField/templateFieldService";
import { result } from "lodash";

const templateRequest = (type: string) => {
  return {
    type: type,
  };
};
const templateSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const templateFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

const frameRequest = (type: string) => {
  return {
    type: type,
  };
};
const frameSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const frameFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

const framedataRequest = (type: string) => {
  return {
    type: type,
  };
};
const framedataSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const framedataFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const addTemplate = (formData: object, callback: Function) => {
  // adminRelativePath(`${SOCIAL_EDIT_TEMPLATE_LAYOUT}/${state.id}`)
  return async (dispatch: any) => {
    dispatch(templateRequest(ADD_TEMPLATE_REQUEST));

    await addTemplateService(formData).then(
      (result: any) => {
        dispatch(templateSuccess(ADD_TEMPLATE_SUCCESS, result));
        customizeShowToastMessageSuccess("Template Added Successfully");
        callback(adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`));
      },
      (error: any) => {
        dispatch(templateFailure(ADD_TEMPLATE_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const viewTemplate = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(VIEW_TEMPLATE_REQUEST));

    await viewTemplateService(searchObj).then(
      (result: any) =>
        dispatch(templateSuccess(VIEW_TEMPLATE_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(VIEW_TEMPLATE_FAILURE, error.message))
    );
  };
};

export const getTemplate = (id: number) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_TEMPLATE_REQUEST));

    await getTemplateService(id).then(
      (result: any) => {
        dispatch(templateSuccess(GET_TEMPLATE_SUCCESS, result.data.data));
        dispatch(templateFailure(UPDATE_TEMPLATE_FAILURE, ""));
      },
      (error: any) =>
        dispatch(templateFailure(GET_TEMPLATE_FAILURE, error.message))
    );
  };
};

export const setTemplateToRedux = (template: any) => {
  return (dispatch: any) => {
    dispatch(templateRequest(GET_TEMPLATE_REQUEST));
    dispatch(templateSuccess(GET_TEMPLATE_SUCCESS, template));
  };
};

export const updateTemplate = (
  fromData: object,
  id: number,
  callback: Function
) => {
  // adminRelativePath(`${SOCIAL_EDIT_TEMPLATE_LAYOUT}/${state.id}`)
  return async (dispatch: any) => {
    dispatch(templateRequest(UPDATE_TEMPLATE_REQUEST));

    await updateTemplateService(getFormData(fromData), id).then(
      (result: any) => {
        dispatch(templateSuccess(UPDATE_TEMPLATE_SUCCESS, result));
        customizeShowToastMessageSuccess("Template Updated Successfully");
        callback(adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`));
      },
      (error: any) => {
        dispatch(templateFailure(UPDATE_TEMPLATE_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const updateTemplateStatus = (
  fromData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(UPDATE_TEMPLATE_STATUS_REQUEST));

    await updateTemplateStatusService(fromData, id).then(
      (result: any) => {
        dispatch(templateSuccess(UPDATE_TEMPLATE_STATUS_SUCCESS, result));
        showToastMessageSuccess();
        callback();
      },
      (error: any) => {
        dispatch(
          templateFailure(UPDATE_TEMPLATE_STATUS_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};

export const getActiveTag = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_ACTIVE_TAG_REQUEST));

    await getActiveTagService().then(
      (result: any) =>
        dispatch(templateSuccess(GET_ACTIVE_TAG_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(GET_ACTIVE_TAG_FAILURE, error.message))
    );
  };
};

export const getActiveCategory = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_ACTIVE_CATEGORY_REQUEST));

    await getActiveCategoryService().then(
      (result: any) =>
        dispatch(templateSuccess(GET_ACTIVE_CATEGORY_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(GET_ACTIVE_CATEGORY_FAILURE, error.message))
    );
  };
};

export const getActiveSubCategory = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_ACTIVE_SUB_CATEGORY_REQUEST));

    await getActiveSubCategoryService().then(
      (result: any) =>
        dispatch(templateSuccess(GET_ACTIVE_SUB_CATEGORY_SUCCESS, result.data)),
      (error: any) =>
        dispatch(
          templateFailure(GET_ACTIVE_SUB_CATEGORY_FAILURE, error.message)
        )
    );
  };
};

export const getSubCategoryByMultipleCategory = (ids: string) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_SELECTED_SUBCATEORY_REUEST));

    await getSelectedSubCategoryService(ids).then(
      (result: any) =>
        dispatch(templateSuccess(GET_SELECTED_SUBCATEORY_SUCCESS, result.data)),
      (error: any) =>
        dispatch(
          templateFailure(GET_SELECTED_SUBCATEORY_FAILURE, error.message)
        )
    );
  };
};

export const getAllLanguages = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_ALL_LANGUAGE_REQUEST));

    await getAllLanguagesService().then(
      (result: any) =>
        dispatch(templateSuccess(GET_ALL_LANGUAGE_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(GET_ALL_LANGUAGE_FAILURE, error.message))
    );
  };
};

export const getAllColours = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_ALL_COLOURS_REQUEST));

    await getAllColoursService().then(
      (result: any) =>
        dispatch(templateSuccess(GET_ALL_COLOURS_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(GET_ALL_COLOURS_FAILURE, error.message))
    );
  };
};

export const getTemplateLayout = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_TEMPLATE_LAYOUT_REQUEST));
    await getTemplateLayoutService().then(
      (result: any) =>
        dispatch(templateSuccess(GET_TEMPLATE_LAYOUT_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(GET_ACTIVE_CATEGORY_FAILURE, error.message))
    );
  };
};
export const getActivetempalteLayuout = (querystring: any) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_TEMPLATE_LAYOUT_REQUEST));
    await getActiveTemplateLayoutService(querystring).then(
      (result: any) =>
        dispatch(templateSuccess(GET_TEMPLATE_LAYOUT_SUCCESS, result.data)),
      (error: any) =>
        dispatch(templateFailure(GET_ACTIVE_CATEGORY_FAILURE, error.message))
    );
  };
};
export const getTemplateLayoutById = (id: any) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_TEMPLATE_LAYOUT_BY_ID_REQUEST));

    await getTemplateLayoutBYIdService(id).then(
      (result: any) =>
        dispatch(
          templateSuccess(GET_TEMPLATE_LAYOUT_BY_ID_SUCCESS, result.data)
        ),
      (error: any) =>
        dispatch(
          templateFailure(GET_TEMPLATE_LAYOUT_BY_ID_FAILURE, error.message)
        )
    );
  };
};

export const getNFCTemplateLayoutById = (id: any) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_NFC_TEMPLATE_LAYOUT_BY_ID_REQUEST));

    await getNFCTemplateLayoutBYIdService(id).then(
      (result: any) =>
        dispatch(
          templateSuccess(GET_NFC_TEMPLATE_LAYOUT_BY_ID_SUCCESS, result.data)
        ),
      (error: any) =>
        dispatch(
          templateFailure(GET_NFC_TEMPLATE_LAYOUT_BY_ID_FAILURE, error.message)
        )
    );
  };
};


export const getDownloadedTemplateLayoutById = (id: any) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_REQUEST));

    await getDownloadedTemplateLayoutBYIdService(id).then(
      (result: any) =>
        dispatch(
          templateSuccess(
            GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
            result.data
          )
        ),
      (error: any) =>
        dispatch(
          templateFailure(
            GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_FAILURE,
            error.message
          )
        )
    );
  };
};

// export const updateTemplateLayout = (
//   formData: object,
//   id: number,
//   callback: Function
// ) => {
//   return async (dispatch: any) => {
//     dispatch(templateRequest(UPDATE_TEMPLATE_LAYOUT_REQUEST));

//     await updateTemplateLayoutService(formData, id).then(
//       (result: any) => {
//         dispatch(templateSuccess(UPDATE_TEMPLATE_LAYOUT_SUCCESS, result));
//         showToastMessageSuccess();
//         callback(adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`));
//       },
//       (error: any) => {
//         dispatch(
//           templateFailure(UPDATE_TEMPLATE_LAYOUT_FAILURE, error.message)
//         );
//         showToastMessageFailure();
//       }
//     );
//   };
// };

export const updateFrameLayout = (
  formData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(UPDATE_FRAME_LAYOUT_REQUEST));

    await updateFrameLayoutService(formData, id).then(
      (result: any) => {
        dispatch(frameSuccess(UPDATE_FRAME_LAYOUT_SUCCESS, result));
        customizeShowToastMessageSuccess("Frame Updated Successfully");
        callback(adminRelativePath(`${SOCIAL_TEMPLATE_FRAMES}`));
      },
      (error: any) => {
        dispatch(frameFailure(UPDATE_FRAME_LAYOUT_FAILURE, error.message));
        showToastMessageFailure(error.response.data.error);
      }
    );
  };
};

export const addFrameLayout = (formData: object, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(ADD_FRAME_LAYOUT_REQUEST));

    await addFrameLayoutService(formData).then(
      (result: any) => {
        dispatch(frameSuccess(ADD_FRAME_LAYOUT_SUCCESS, result));
        customizeShowToastMessageSuccess("Frame Added Successfully");
        callback(adminRelativePath(`${SOCIAL_TEMPLATE_FRAMES}`));
      },
      (error: any) => {
        dispatch(frameFailure(ADD_FRAME_LAYOUT_FAILURE, error.message));
        showToastMessageFailure(error.response.data.error);
      }
    );
  };
};

export const getFrameData = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(framedataRequest(GET_FRAME_REQUEST));
    await getFrameListService(searchObj).then(
      (result: any) =>
        dispatch(framedataSuccess(GET_FRAME_SUCCESS, result.data)),
      (error: any) =>
        dispatch(framedataFailure(GET_FRAME_FAILURE, error.message))
    );
  };
};
export const getNFCFrameData = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(framedataRequest(GET_NFC_FRAME_REQUEST));
    await getNFCFrameListService(searchObj).then(
      (result: any) =>
        dispatch(framedataSuccess(GET_NFC_FRAME_SUCCESS, result.data)),
      (error: any) =>
        dispatch(framedataFailure(GET_NFC_FRAME_FAILURE, error.message))
    );
  };
};
///////////////////////////////////////////////////
export const postFrameLayout = (frameData: any, callBack?: Function) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(POST_FRAME_IMAGE_REQUEST));

    await postFrameLayoutDataService(frameData).then(
      (result: any) => {
        dispatch(frameSuccess(POST_FRAME_IMAGE_SUCEESS, result.data));
        callBack && callBack();
      },
      (error: any) => {
        dispatch(frameFailure(POST_FRAME_IMAGE_FAILURE, error.message));
        customizeShowToastMessageError(error?.response?.data?.title);
      }
    );
  };
};

export const postNFCFrameLayout = (frameData: any, callBack?: Function) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(NFC_FRAME_IMAGE_REQUEST));

    await postNFCFrameLayoutDataService(frameData).then(
      (result: any) => {
        dispatch(frameSuccess(NFC_FRAME_IMAGE_SUCEESS, result.data));
        callBack && callBack();
      },
      (error: any) => {
        dispatch(frameFailure(NFC_FRAME_IMAGE_FAILURE, error.message));
        customizeShowToastMessageError(error?.response?.data?.title);
      }
    );
  };
};


export const postFrameLayoutAndImage = (
  frameImageData: any,
  frameLayoutData: any,
  isUpdate: boolean,
  callBack?: Function,
  errCallback?: Function,
  isAdmin?: boolean,
  FrameAssignCallback? : Function
) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(POST_FRAME_IMAGE_REQUEST));

    await postFrameImageService(frameImageData).then(
      async (result: any) => {
        const updateFrameLayout = {
          ...frameLayoutData,
          frameId: result.data.data,
        };
        const { frameImageURL, ...rest } = updateFrameLayout;
        await dispatch(postFrameLayout(rest, (callBack && isAdmin) ? (callBack as Function) : undefined));

        if (!isAdmin) {
          const AssignPayload = {frameId : result.data.data}
          await dispatch(assignAndDownloadFrameToUser(AssignPayload, FrameAssignCallback));
        }
      },
      async (error: any) => {
        dispatch(frameFailure(POST_FRAME_IMAGE_FAILURE, error.message));
        errCallback && errCallback();
        customizeShowToastMessageError(
          error.response.data.error.errorMessage || error.response.data.message
        );
      }
    );
  };
};
export const postNFCFrameLayoutAndImage = (
  frameImageData: any,
  frameLayoutData: any,
  isUpdate: boolean,
  callBack?: Function,
  errCallback?: Function
) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(NFC_FRAME_IMAGE_REQUEST));

    await postNFCFrameImageService(frameImageData).then(
      async (result: any) => {
        const updateFrameLayout = {
          ...frameLayoutData,
          frameId: result.data.data,
        };
        const { frameImageURL, ...rest } = updateFrameLayout;
        await dispatch(postNFCFrameLayout(rest, callBack && callBack));
      },
      async (error: any) => {
        dispatch(frameFailure(NFC_FRAME_IMAGE_FAILURE, error.message));
        errCallback && errCallback();
        customizeShowToastMessageError(
          error.response.data.error.errorMessage || error.response.data.message
        );
      }
    );
  };
};

export const assignFrameToUser = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(ASSIGN_FRAME_REQUEST));

    await assignFrameService(data).then(
      (result: any) => {
        dispatch(templateSuccess(ASSIGN_FRAME_SUCEESS, result.data));
        callback();
        showToastMessageSuccess(result.data.message);
      },
      (error: any) => {
        dispatch(templateFailure(ASSIGN_FRAME_FAILURE, error.message));
      }
    );
  };
};

export const assignAndDownloadFrameToUser = (data : any , callback? : Function)=>{
    return async (dispatch : any)=>{
      dispatch(templateRequest(ASSIGN_FRAME_REQUEST));
      await assignUserFrameService(data).then(
        (result: any) => {
          dispatch(templateSuccess(ASSIGN_FRAME_SUCEESS, result.data));
          callback && callback();
          showToastMessageSuccess(result.data.message);
        },
        (error: any) => {
          dispatch(templateFailure(ASSIGN_FRAME_FAILURE, error.message));
        }
      )
    }
}

export const downloadNFCFrameToUser = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(templateRequest(NFC_CARD_DOWNLOAD_REQUEST))
    await downloadNFCFrameService(data).then(
      (result: any) => {
        dispatch(templateSuccess(NFC_CARD_DOWNLOAD_SUCCESS, result.data));
        callback(result.data);
        showToastMessageSuccess(result.data.message);
      },
      (error: any) => {
       dispatch(templateFailure(NFC_CARD_DOWNLOAD_FAILURE, error.message));
      }
    );
  };
};

export const getFont = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_FONT_REQUEST));

    await getFontService().then(
      (result: any) => dispatch(templateSuccess(GET_FONT_SUCCESS, result.data)),
      (error: any) => dispatch(templateFailure(GET_FONT_FAILURE, error.message))
    );
  };
};

export const getNFCFont = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(GET_NFC_FONT_REQUEST));

    await getNFCFontService().then(
      (result: any) => dispatch(templateSuccess(GET_NFC_FONT_SUCCESS, result.data)),
      (error: any) => dispatch(templateFailure(GET_NFC_FONT_FAILURE, error.message))
    );
  };
};

export const DeleteNFCFrame = (id: number, callback?: Function) => {
  return async (dispatch: any) => {
    dispatch(frameRequest(NFC_FRAME_DELETE_REQUEST));

    await DeleteNFCFrameService(id).then(
      (result: any) => {
        dispatch(frameSuccess(NFC_FRAME_DELETE_REQUEST, result.data));
        callback && callback();
      },
      (error: any) => {
        dispatch(frameFailure(NFC_FRAME_DELETE_REQUEST, error.message));
        showToastMessageFailure(error.response.data.error);
      }
    );
  };
}