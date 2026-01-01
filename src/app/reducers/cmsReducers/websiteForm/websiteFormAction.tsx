import {
  customizeShowToastMessageError,
  showToastMessageFailure,
} from "@src/app/helpers/helperFunction";
import {
  ADD_IMAGE_SLIDER_FAILURE,
  ADD_IMAGE_SLIDER_REQUEST,
  ADD_IMAGE_SLIDER_SUCCESS,
  ADD_PRODUCT_FAILURE,
  ADD_PRODUCT_REQUEST,
  ADD_PRODUCT_SUCCESS,
  BUSINESS_CAT_SEQUENCE_FAILURE,
  BUSINESS_CAT_SEQUENCE_REQUEST,
  BUSINESS_CAT_SEQUENCE_SUCCESS,
  COUNTER_SEQUENCE_FAILURE,
  COUNTER_SEQUENCE_REQUEST,
  COUNTER_SEQUENCE_SUCCESS,
  DELETE_BUSINESS_CAT_FAILURE,
  DELETE_BUSINESS_CAT_REQUEST,
  DELETE_BUSINESS_CAT_SUCCESS,
  DELETE_IMAGE_SLIDER_FAILURE,
  DELETE_IMAGE_SLIDER_REQUEST,
  DELETE_IMAGE_SLIDER_SUCCESS,
  DELETE_PRODUCT_FAILURE,
  DELETE_PRODUCT_REQUEST,
  DELETE_PRODUCT_SUCCESS,
  EDIT_PRODUCT_FAILURE,
  EDIT_PRODUCT_REQUEST,
  EDIT_PRODUCT_SUCCESS,
  FOOTER_TEXT_LINK_SEQUENCE_FAILURE,
  FOOTER_TEXT_LINK_SEQUENCE_REQUEST,
  FOOTER_TEXT_LINK_SEQUENCE_SUCCESS,
  GALLERY_SEQUENCE_FAILURE,
  GALLERY_SEQUENCE_REQUEST,
  GALLERY_SEQUENCE_SUCCESS,
  GET_BUSINESS_CAT_BY_ID_FAILURE,
  GET_BUSINESS_CAT_BY_ID_REQUEST,
  GET_BUSINESS_CAT_BY_ID_SUCCESS,
  GET_BUSINESS_CAT_FAILURE,
  GET_BUSINESS_CAT_REQUEST,
  GET_BUSINESS_CAT_SUCCESS,
  GET_CUSTOM_PAGE_BY_ID_FAILURE,
  GET_CUSTOM_PAGE_BY_ID_REQUEST,
  GET_CUSTOM_PAGE_BY_ID_SUCCESS,
  GET_FONTS_FAILURE,
  GET_FONTS_REQUEST,
  GET_FONTS_SUCCESS,
  GET_FOOTER_TEXT_LINK_BY_ID_FAILURE,
  GET_FOOTER_TEXT_LINK_BY_ID_REQUEST,
  GET_FOOTER_TEXT_LINK_BY_ID_SUCCESS,
  GET_GALLERY_BY_ID_FAILURE,
  GET_GALLERY_BY_ID_REQUEST,
  GET_GALLERY_BY_ID_SUCCESS,
  GET_IMAGE_SLIDER_BY_ID_FAILURE,
  GET_IMAGE_SLIDER_BY_ID_REQUEST,
  GET_IMAGE_SLIDER_BY_ID_SUCCESS,
  GET_IMAGE_SLIDER_FAILURE,
  GET_IMAGE_SLIDER_REQUEST,
  GET_IMAGE_SLIDER_SUCCESS,
  GET_PRODUCT_BY_CAT_ID_FAILURE,
  GET_PRODUCT_BY_CAT_ID_REQUEST,
  GET_PRODUCT_BY_CAT_ID_SUCCESS,
  GET_SLIDER_BY_ID_FAILURE,
  GET_SLIDER_BY_ID_REQUEST,
  GET_SLIDER_BY_ID_SUCCESS,
  GET_TESTIMONIAL_BY_ID_FAILURE,
  GET_TESTIMONIAL_BY_ID_REQUEST,
  GET_TESTIMONIAL_BY_ID_SUCCESS,
  IMAGE_SLIDER_SEQUENCE_FAILURE,
  IMAGE_SLIDER_SEQUENCE_REQUEST,
  IMAGE_SLIDER_SEQUENCE_SUCCESS,
  PRODUCT_SEQUENCE_FAILURE,
  PRODUCT_SEQUENCE_REQUEST,
  PRODUCT_SEQUENCE_SUCCESS,
  SLIDER_SEQUENCE_FAILURE,
  SLIDER_SEQUENCE_REQUEST,
  SLIDER_SEQUENCE_SUCCESS,
  TEAM_SEQUENCE_FAILURE,
  TEAM_SEQUENCE_REQUEST,
  TEAM_SEQUENCE_SUCCESS,
  TESTIMONIAL_SEQUENCE_FAILURE,
  TESTIMONIAL_SEQUENCE_REQUEST,
  TESTIMONIAL_SEQUENCE_SUCCESS,
  UPDATE_BUSINESS_CAT_SEQUENCE_REQUEST,
} from "../actionTypes";
import {
  ADD_COUNTER_FAILURE,
  ADD_COUNTER_REQUEST,
  ADD_COUNTER_SUCCESS,
  ADD_CUSTOM_FAILURE,
  ADD_CUSTOM_REQUEST,
  ADD_CUSTOM_SUCCESS,
  ADD_FOOTER_TEXT_LINK_FAILURE,
  ADD_FOOTER_TEXT_LINK_REQUEST,
  ADD_FOOTER_TEXT_LINK_SUCCESS,
  ADD_GALLERY_FAILURE,
  ADD_GALLERY_REQUEST,
  ADD_GALLERY_SUCCESS,
  ADD_SLIDER_FAILURE,
  ADD_SLIDER_REQUEST,
  ADD_SLIDER_SUCCESS,
  ADD_TEAM_FAILURE,
  ADD_TEAM_REQUEST,
  ADD_TEAM_SUCCESS,
  ADD_TESTIMONIAL_FAILURE,
  ADD_TESTIMONIAL_REQUEST,
  ADD_TESTIMONIAL_SUCCESS,
  DELETE_COUNTER_FAILURE,
  DELETE_COUNTER_REQUEST,
  DELETE_COUNTER_SUCCESS,
  DELETE_CUSTOM_FAILURE,
  DELETE_CUSTOM_REQUEST,
  DELETE_CUSTOM_SUCCESS,
  DELETE_FOOTER_TEXT_LINK_FAILURE,
  DELETE_FOOTER_TEXT_LINK_REQUEST,
  DELETE_FOOTER_TEXT_LINK_SUCCESS,
  DELETE_GALLERY_FAILURE,
  DELETE_GALLERY_REQUEST,
  DELETE_GALLERY_SUCCESS,
  DELETE_SLIDER_FAILURE,
  DELETE_SLIDER_REQUEST,
  DELETE_SLIDER_SUCCESS,
  DELETE_TEAM_FAILURE,
  DELETE_TEAM_REQUEST,
  DELETE_TEAM_SUCCESS,
  DELETE_TESTIMONIAL_FAILURE,
  DELETE_TESTIMONIAL_REQUEST,
  DELETE_TESTIMONIAL_SUCCESS,
  GET_COUNTER_BY_ID_FAILURE,
  GET_COUNTER_BY_ID_REQUEST,
  GET_COUNTER_BY_ID_SUCCESS,
  GET_COUNTER_FAILURE,
  GET_COUNTER_REQUEST,
  GET_COUNTER_SUCCESS,
  GET_CUSTOM_FAILURE,
  GET_CUSTOM_REQUEST,
  GET_CUSTOM_SUCCESS,
  GET_DETAILS_FAILURE,
  GET_DETAILS_REQUEST,
  GET_DETAILS_SUCCESS,
  GET_FOOTER_TEXT_LINK_FAILURE,
  GET_FOOTER_TEXT_LINK_REQUEST,
  GET_FOOTER_TEXT_LINK_SUCCESS,
  GET_GALLERY_FAILURE,
  GET_GALLERY_REQUEST,
  GET_GALLERY_SUCCESS,
  GET_SLIDER_FAILURE,
  GET_SLIDER_REQUEST,
  GET_SLIDER_SUCCESS,
  GET_TEAM_BY_FAILURE,
  GET_TEAM_BY_REQUEST,
  GET_TEAM_BY_SUCCESS,
  GET_TEAM_FAILURE,
  GET_TEAM_REQUEST,
  GET_TEAM_SUCCESS,
  GET_TESTIMONIALS_FAILURE,
  GET_TESTIMONIALS_REQUEST,
  GET_TESTIMONIALS_SUCCESS,
  ADD_BUSINESS_CAT_FAILURE,
  ADD_BUSINESS_CAT_REQUEST,
  ADD_BUSINESS_CAT_SUCCESS,
} from "../actionTypes";
import {
  addBusinessCatService,
  addCounterService,
  addCustomPageService,
  addFooterTextLinkService,
  addGalleryItemsService,
  addImageSliderService,
  addProductService,
  addSliderService,
  addTeamService,
  addTestimonialService,
  businessCatSequenceService,
  counterSequenceService,
  deleteBusinessCatService,
  deleteCounterService,
  deleteCustomPageService,
  deleteFooterTextLinkService,
  deleteGalleryItemsService,
  deleteImageSliderService,
  deleteProductService,
  deleteSliderService,
  deleteTeamService,
  deleteTestimonialService,
  footerTextLinkSequenceService,
  gallerySequenceService,
  getBusinessCatByIdService,
  getBusinessCatService,
  getCounterByIdService,
  getCounterService,
  getCustomPageByIdService,
  getCustomPagesService,
  getDetailsService,
  getFontsService,
  getFooterTextLinkByIdService,
  getFooterTextLinkService,
  getGalleryItemsByIdService,
  getGalleryItemsService,
  getImageSliderByIdService,
  getImageSliderService,
  getProductByCatIdService,
  getProductByIdService,
  getSliderByIdService,
  getSliderService,
  getTeamByIdService,
  getTeamService,
  getTestimonialByIdService,
  getTestimonialsService,
  imageSliderSequenceService,
  postDetailsService,
  productSequenceService,
  sliderSequenceService,
  teamSequenceService,
  testimonialSequenceService,
  updateBusinessCatSequenceService,
} from "./websiteFormService";

const Request = (type: string, method?: string, onSave?: boolean) => {
  return {
    type: type,
    method: method ? method : null,
    onSave: onSave ? onSave : null,
  };
};
const Success = (
  type: string,
  data: object,
  method?: string,
  onSave?: boolean
) => {
  return {
    type: type,
    payload: data,
    method: method ? method : null,
    onSave: onSave ? onSave : null,
  };
};
const Failure = (
  type: string,
  error: string,
  method?: string,
  onSave?: boolean
) => {
  return {
    type: type,
    payload: error,
    method: method ? method : null,
    onSave: onSave ? onSave : null,
  };
};

// Basic
export const getDetailsAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_DETAILS_REQUEST, "get"));
    await getDetailsService().then(
      (result: any) => {
        dispatch(Success(GET_DETAILS_SUCCESS, result.data.data, "get"));
      },
      (error: any) => {
        dispatch(Failure(GET_DETAILS_FAILURE, error.message, "get"));
      }
    );
  };
};

export const postDetailsAction = (
  data: any,
  callback: any,
  onSave?: boolean
) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_DETAILS_REQUEST, "post", onSave && onSave));
    await postDetailsService(data).then(
      (result: any) => {
        dispatch(
          Success(
            GET_DETAILS_SUCCESS,
            result.data.data,
            "post",
            onSave && onSave
          )
        );
        callback();
      },
      (error: any) => {
        dispatch(
          Failure(GET_DETAILS_FAILURE, error.message, "post", onSave && onSave)
        );
        showToastMessageFailure(error.response?.data?.message);
      }
    );
  };
};

// TESTIMONIALS
export const getTestimonialsAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_TESTIMONIALS_REQUEST));
    await getTestimonialsService().then(
      (result: any) => {
        dispatch(Success(GET_TESTIMONIALS_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(Failure(GET_TESTIMONIALS_FAILURE, error.message));
      }
    );
  };
};

export const getTestimonialByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_TESTIMONIAL_BY_ID_REQUEST));
    await getTestimonialByIdService(id).then(
      (result: any) => {
        dispatch(Success(GET_TESTIMONIAL_BY_ID_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(Failure(GET_TESTIMONIAL_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addTestimonialAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_TESTIMONIAL_REQUEST));
    await addTestimonialService(data).then(
      (result: any) => {
        dispatch(Success(ADD_TESTIMONIAL_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        showToastMessageFailure(error.response.data.message);
        dispatch(Failure(ADD_TESTIMONIAL_FAILURE, error.message));
      }
    );
  };
};

export const testimonialSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(TESTIMONIAL_SEQUENCE_REQUEST));
    await testimonialSequenceService(data).then(
      (result: any) => {
        dispatch(Success(TESTIMONIAL_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(TESTIMONIAL_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteTestimonialAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_TESTIMONIAL_REQUEST));
    await deleteTestimonialService(data).then(
      (result: any) => {
        dispatch(Success(DELETE_TESTIMONIAL_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_TESTIMONIAL_FAILURE, error.message));
      }
    );
  };
};

// Gallery
export const getGalleryItemsAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_GALLERY_REQUEST));
    await getGalleryItemsService().then(
      (result: any) => dispatch(Success(GET_GALLERY_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_GALLERY_FAILURE, error.message));
      }
    );
  };
};

export const getGalleryItemByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_GALLERY_BY_ID_REQUEST));
    await getGalleryItemsByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_GALLERY_BY_ID_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_GALLERY_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addGalleryItemAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_GALLERY_REQUEST));
    await addGalleryItemsService(data).then(
      (result: any) => {
        dispatch(Success(ADD_GALLERY_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        showToastMessageFailure(error.response.data.message);
        dispatch(Failure(ADD_GALLERY_FAILURE, error.message));
      }
    );
  };
};

export const gallerySequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GALLERY_SEQUENCE_REQUEST));
    await gallerySequenceService(data).then(
      (result: any) => {
        dispatch(Success(GALLERY_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(GALLERY_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteGalleryItemAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_GALLERY_REQUEST));
    await deleteGalleryItemsService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_GALLERY_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_GALLERY_FAILURE, error.message));
      }
    );
  };
};

// Counter
export const getCounterAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_COUNTER_REQUEST));
    await getCounterService().then(
      (result: any) => dispatch(Success(GET_COUNTER_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_COUNTER_FAILURE, error.message));
      }
    );
  };
};

export const getCounterByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_COUNTER_BY_ID_REQUEST));
    await getCounterByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_COUNTER_BY_ID_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_COUNTER_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addCounterAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_COUNTER_REQUEST));
    await addCounterService(data).then(
      (result: any) => {
        dispatch(Success(ADD_COUNTER_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_COUNTER_FAILURE, error.message));
      }
    );
  };
};

export const counterSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(COUNTER_SEQUENCE_REQUEST));
    await counterSequenceService(data).then(
      (result: any) => {
        dispatch(Success(COUNTER_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(COUNTER_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteCounterAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_COUNTER_REQUEST));
    await deleteCounterService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_COUNTER_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_COUNTER_FAILURE, error.message));
      }
    );
  };
};

// Team
export const getTeamAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_TEAM_REQUEST));
    await getTeamService().then(
      (result: any) => dispatch(Success(GET_TEAM_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_TEAM_FAILURE, error.message));
      }
    );
  };
};

export const getTeamByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_TEAM_BY_REQUEST));
    await getTeamByIdService(id).then(
      (result: any) => dispatch(Success(GET_TEAM_BY_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_TEAM_BY_FAILURE, error.message));
      }
    );
  };
};

export const addTeamAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_TEAM_REQUEST));
    await addTeamService(data).then(
      (result: any) => {
        dispatch(Success(ADD_TEAM_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        showToastMessageFailure(error.response.data.message);
        dispatch(Failure(ADD_TEAM_FAILURE, error.message));
      }
    );
  };
};

export const teamSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(TEAM_SEQUENCE_REQUEST));
    await teamSequenceService(data).then(
      (result: any) => {
        dispatch(Success(TEAM_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(TEAM_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteTeamAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_TEAM_REQUEST));
    await deleteTeamService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_TEAM_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_TEAM_FAILURE, error.message));
      }
    );
  };
};

// TextLink - Footer
export const getFooterTextLinkAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_FOOTER_TEXT_LINK_REQUEST));
    await getFooterTextLinkService().then(
      (result: any) =>
        dispatch(Success(GET_FOOTER_TEXT_LINK_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_FOOTER_TEXT_LINK_FAILURE, error.message));
      }
    );
  };
};

export const getFooterTextLinkByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_FOOTER_TEXT_LINK_BY_ID_REQUEST));
    await getFooterTextLinkByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_FOOTER_TEXT_LINK_BY_ID_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_FOOTER_TEXT_LINK_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addFooterTextLinkAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_FOOTER_TEXT_LINK_REQUEST));
    await addFooterTextLinkService(data).then(
      (result: any) => {
        dispatch(Success(ADD_FOOTER_TEXT_LINK_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_FOOTER_TEXT_LINK_FAILURE, error.message));
      }
    );
  };
};

export const footerTextLinkSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(FOOTER_TEXT_LINK_SEQUENCE_REQUEST));
    await footerTextLinkSequenceService(data).then(
      (result: any) => {
        dispatch(Success(FOOTER_TEXT_LINK_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(FOOTER_TEXT_LINK_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteFooterTextLinkAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_FOOTER_TEXT_LINK_REQUEST));
    await deleteFooterTextLinkService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_FOOTER_TEXT_LINK_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_FOOTER_TEXT_LINK_FAILURE, error.message));
      }
    );
  };
};

// SLider
export const getSliderAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_SLIDER_REQUEST));
    await getSliderService().then(
      (result: any) => dispatch(Success(GET_SLIDER_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_SLIDER_FAILURE, error.message));
      }
    );
  };
};

export const getSliderByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_SLIDER_BY_ID_REQUEST));
    await getSliderByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_SLIDER_BY_ID_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_SLIDER_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addSliderAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_SLIDER_REQUEST));
    await addSliderService(data).then(
      (result: any) => {
        dispatch(Success(ADD_SLIDER_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_SLIDER_FAILURE, error.message));

        showToastMessageFailure(error.response.data.message);
      }
    );
  };
};

export const sliderSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(SLIDER_SEQUENCE_REQUEST));
    await sliderSequenceService(data).then(
      (result: any) => {
        dispatch(Success(SLIDER_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(SLIDER_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteSliderAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_SLIDER_REQUEST));
    await deleteSliderService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_SLIDER_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_SLIDER_FAILURE, error.message));
      }
    );
  };
};

// Custom Page
export const getCustomPagesAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_CUSTOM_REQUEST));
    await getCustomPagesService().then(
      (result: any) => dispatch(Success(GET_CUSTOM_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_CUSTOM_FAILURE, error.message));
      }
    );
  };
};

export const getCustomPageByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_CUSTOM_PAGE_BY_ID_REQUEST));
    await getCustomPageByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_CUSTOM_PAGE_BY_ID_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_CUSTOM_PAGE_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addCustomPageAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_CUSTOM_REQUEST));
    await addCustomPageService(data).then(
      (result: any) => {
        dispatch(Success(ADD_CUSTOM_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_CUSTOM_FAILURE, error.message));
      }
    );
  };
};

export const deleteCustomPageAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_CUSTOM_REQUEST));
    await deleteCustomPageService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_CUSTOM_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_CUSTOM_FAILURE, error.message));
      }
    );
  };
};

// Category
export const addBusinessCatAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_BUSINESS_CAT_REQUEST));
    await addBusinessCatService(data).then(
      (result: any) => {
        dispatch(Success(ADD_BUSINESS_CAT_SUCCESS, result.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_BUSINESS_CAT_FAILURE, error.message));
        showToastMessageFailure(error.response.data.message);
      }
    );
  };
};

export const updateBusinessCatSequenceAction = (
  data: any
) => {
  return async (dispatch: any) => {
    dispatch(Success(UPDATE_BUSINESS_CAT_SEQUENCE_REQUEST, data));
    await updateBusinessCatSequenceService(data);
  };
};

export const getBusinessCatAction = (callback?: any, id?: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_BUSINESS_CAT_REQUEST));
    await getBusinessCatService(id && id).then(
      (result: any) => {
        dispatch(Success(GET_BUSINESS_CAT_SUCCESS, result.data));
        if (callback) {
          callback();
        }
      },
      (error: any) => dispatch(Failure(GET_BUSINESS_CAT_FAILURE, error.message))
    );
  };
};

export const getBusinessCatByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_BUSINESS_CAT_BY_ID_REQUEST));
    await getBusinessCatByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_BUSINESS_CAT_BY_ID_SUCCESS, result.data)),
      (error: any) =>
        dispatch(Failure(GET_BUSINESS_CAT_BY_ID_FAILURE, error.message))
    );
  };
};

export const deleteBusinessCatAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_BUSINESS_CAT_REQUEST));
    await deleteBusinessCatService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_BUSINESS_CAT_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_BUSINESS_CAT_FAILURE, error.message));
      }
    );
  };
};

export const businessCatSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(BUSINESS_CAT_SEQUENCE_REQUEST));
    await businessCatSequenceService(data).then(
      (result: any) => {
        dispatch(Success(BUSINESS_CAT_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(BUSINESS_CAT_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

// Product Service
export const getProductByCatIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_PRODUCT_BY_CAT_ID_REQUEST));
    await getProductByCatIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_PRODUCT_BY_CAT_ID_SUCCESS, result.data)),
      (error: any) =>
        dispatch(Failure(GET_PRODUCT_BY_CAT_ID_FAILURE, error.message))
    );
  };
};

export const getProductByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(EDIT_PRODUCT_REQUEST));
    await getProductByIdService(id).then(
      (result: any) => dispatch(Success(EDIT_PRODUCT_SUCCESS, result.data)),
      (error: any) => dispatch(Failure(EDIT_PRODUCT_FAILURE, error.message))
    );
  };
};

export const deleteProductAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_PRODUCT_REQUEST));
    await deleteProductService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_PRODUCT_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_PRODUCT_FAILURE, error.message));
      }
    );
  };
};

export const addProductAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_PRODUCT_REQUEST));
    await addProductService(data).then(
      (result: any) => {
        dispatch(Success(ADD_PRODUCT_SUCCESS, result.data));
        // dispatch(
        //   businessCatSequenceAction({
        //     categoryId: result.data.data.categoryId,
        //     productId: result.data.data.id,
        //   })
        // );
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_PRODUCT_FAILURE, error.message));
        showToastMessageFailure(error.response.data.message);
      }
    );
  };
};

export const productSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Success(PRODUCT_SEQUENCE_REQUEST,data));
    await productSequenceService(data).then(
      // (result: any) => {
      //   dispatch(Success(PRODUCT_SEQUENCE_SUCCESS, result.data.data));
      // },
      // (error: any) => {
      //   dispatch(Failure(PRODUCT_SEQUENCE_FAILURE, error.message));
      // }
    );
  };
};

// Image Slider
export const getImageSliderAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_IMAGE_SLIDER_REQUEST));
    await getImageSliderService().then(
      (result: any) =>
        dispatch(Success(GET_IMAGE_SLIDER_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_IMAGE_SLIDER_FAILURE, error.message));
      }
    );
  };
};

export const getImageSliderByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_IMAGE_SLIDER_BY_ID_REQUEST));
    await getImageSliderByIdService(id).then(
      (result: any) =>
        dispatch(Success(GET_IMAGE_SLIDER_BY_ID_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_IMAGE_SLIDER_BY_ID_FAILURE, error.message));
      }
    );
  };
};

export const addImageSliderAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_IMAGE_SLIDER_REQUEST));
    await addImageSliderService(data).then(
      (result: any) => {
        dispatch(Success(ADD_IMAGE_SLIDER_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        showToastMessageFailure(error.response.data.message);
        dispatch(Failure(ADD_IMAGE_SLIDER_FAILURE, error.message));
      }
    );
  };
};

export const imageSliderSequenceAction = (data: any) => {
  return async (dispatch: any) => {
    dispatch(Request(IMAGE_SLIDER_SEQUENCE_REQUEST));
    await imageSliderSequenceService(data).then(
      (result: any) => {
        dispatch(Success(IMAGE_SLIDER_SEQUENCE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(IMAGE_SLIDER_SEQUENCE_FAILURE, error.message));
      }
    );
  };
};

export const deleteImageSliderAction = (id: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_IMAGE_SLIDER_REQUEST));
    await deleteImageSliderService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_IMAGE_SLIDER_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(DELETE_IMAGE_SLIDER_FAILURE, error.message));
      }
    );
  };
};

export const getFontsAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_FONTS_REQUEST));
    await getFontsService().then(
      (result: any) => dispatch(Success(GET_FONTS_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_FONTS_FAILURE, error.message));
      }
    );
  };
};
