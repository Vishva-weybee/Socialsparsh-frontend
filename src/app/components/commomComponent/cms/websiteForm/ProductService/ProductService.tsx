import { connect } from "react-redux";

import {
  addBusinessCatAction,
  deleteBusinessCatAction,
  getBusinessCatByIdAction,
  getBusinessCatAction,
  getProductByCatIdAction,
  getProductByIdAction,
  addProductAction,
  productSequenceAction,
  businessCatSequenceAction,
  deleteProductAction,
  updateBusinessCatSequenceAction,
} from "../../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Loader from "../../../common/Loader";
import { Sortable } from "@shopify/draggable";

import { ErrorMessage, Field, Form, Formik } from "formik";
import { InputImage } from "../../../common/InputImage/InputImage";
import { KTSVG } from "../../../../../../_metronic/helpers";
import * as Yup from "yup";

import {
  getCachedImage,
  getCommaSeparatedString,
  getCorrectLinkUrl,
  getNCharacters,
  replaceImage,
  setSlug,
  stripHtml,
} from "../../../../../helpers/helperFunction";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import Editor from "ckeditor5-custom-build";
import { CANCEL, SAVING } from "@src/app/helpers/GlobalConstants";
import Ai from "../../../common/Ai";
import {
  getBrandInfoAction,
  getUserLocationAction,
} from "@src/app/reducers/onBoardingReducers/onboardingAction";
import SeoFields from "../SeoFields";
import { isEmpty, lastIndexOf } from "lodash";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import { MyCustomUploadAdapterPlugin } from "@src/app/components/MyUploadAdapter";
import { ckEditorToolbar } from "@src/app/helpers/variables/web/webVariable";
import EditCategory from "./EditCategory";
import AddCategory from "./AddCategory";
import ProductCard from "./ProductCard";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "react-beautiful-dnd";
import ProductListing from "./ProductListing";
import { getUpdatedSequence } from "./productHelper";

export interface props {
  loadingBusinessCat: boolean;
  businessCat: any;
  errBusinessCat: any;
  getBusinessCat: Function;
  getBusinessCatById: Function;
  businessCatById: any;
  addBusinessCat: Function;
  updateBusinessCatSequece: Function;
  deleteBusinessCat: Function;

  getProductByCatId: Function;
  proByCatId: any;
  loadingProByCatId: boolean;
  errProByCatId: any;
  productById: any;
  deleteProduct: Function;
  getProductById: Function;
  addProduct: Function;
  setProductSequence: Function;
  setCategorySequence: Function;
  addCatLoading: boolean;
  loadingAddProduct: boolean;
  brandInfo: any;
  getBrandInfo: Function;
  locationList: any;
  getUserLocation: Function;
  details: any;
}

const ProductService: React.FC<props> = ({
  loadingBusinessCat,
  errBusinessCat,
  businessCat,
  businessCatById,
  addBusinessCat,
  updateBusinessCatSequece,
  deleteBusinessCat,
  getBusinessCat,
  getBusinessCatById,
  getProductByCatId,
  proByCatId,
  loadingProByCatId,
  errProByCatId,
  productById,
  deleteProduct,
  getProductById,
  addProduct,
  setProductSequence,
  setCategorySequence,
  addCatLoading,
  loadingAddProduct,
  brandInfo,
  getBrandInfo,
  locationList,
  getUserLocation,
  details,
}) => {
  const categoryType = details?.brandInfo?.find(
    (x: any) => x.brandField == "Business Type"
  ).value;
  const [editCat, setEditCat] = useState({ id: null, catAdd: false });
  const [editProduct, setEditProduct] = useState<any>(false);
  const [showForm, setShowForm] = useState({ id: null, proAdd: false });
  const [isCatAdd, setIsCatAdd] = useState(false);
  const [isCatAdded, setIsCatAdded] = useState(false);
  const [isDeleteItem,setIsDeleteItem]=useState(false);
  const containerRef = useRef<any>([]);
  const [newSequence, setNewSequence] = useState<any>([]);
  const productFormRef: any = useRef<any>([]);
  const [submitCount, setSubmitCount] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    getBusinessCat();
    getBrandInfo();
    getUserLocation();
  }, []);

  const handleEditProduct = async (productId: any, category: any, i: any) => {
    setEditProduct(true);
    setShowForm({ id: category.id, proAdd: true });

    await getProductById(productId);

    await productFormRef.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
  };

  const handleDeleteProduct = (productId: any) => {
    setIsDeleteItem(true);
    deleteProduct(productId, () => {
      getBusinessCat();
    }).then(()=>{
      setIsDeleteItem(false)
    });
  };

  const handleDeleteCategory = async (e: any, catId: any) => {
    setIsDeleteItem(true);
    deleteBusinessCat(catId, () => getBusinessCat()).then(()=>{
    setIsDeleteItem(false)
    });
  };
  

  const handleEditCategory = (category: any) => {
    setEditCat({ id: category.id, catAdd: true });
  };

  const handleSubmit = (values: any, resetForm: any, catId: any) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]: any) => {
      if (key == "categoryId") {
        formData.append("categoryId", catId);
      } else if (value == null) {
        return;
      } else {
        formData.append(key, typeof value == "string" ? value.trim() : value);
      }
    });

    if (!values.categoryId) {
      formData.append("categoryId", catId);
    }

    addProduct(formData, () => {
      getBusinessCat();
      setShowForm({ id: null, proAdd: false });
      resetForm();
      setEditProduct(false);
    });
  };

  const validateEditCat = Yup.object().shape({
    categoryName: Yup.string().required("Required"),
  });

  const validationSchema = Yup.object().shape({
    description: Yup.string().trim().required("Description is required"),
    productName: Yup.string().trim().required("Name is required"),
    productPageTitle: Yup.string().trim().required("Page Title is required"),
    productPageSlug: Yup.string().required("Page Slug is required"),
    image: Yup.mixed()
      .nullable()
      .test({
        name: "",
        test: function (value: any) {
          if (value) {
            return true;
          } else if (this.parent.imagePath) {
            return true;
          } else {
            return false;
          }
        },
        message: "Image is required",
      })
      .test("is-valid-type", "Invalid image format", (value: any) => {
        if (!editProduct) {
          const supportedFormats: any = {
            image: ["jpg", "jpeg"],
          };
          return (
            value &&
            value.name.toLowerCase() &&
            supportedFormats["image"].indexOf(
              value && value.name.toLowerCase().split(".").pop()
            ) > -1
          );
        }
        return true;
      }),
    buttonLink: Yup.string()
      .nullable()
      .trim()
      .test("checkUrl", "Incorrect URL Format", function (value) {
        if (value != undefined) {
          return getCorrectLinkUrl(value);
        }
        return true;
      }),
  });

  const initialValues = {
    description: "",
    price: "",
    buttonLink: "",
    buttonText: "",
    image: "",
    displayOnHome: false,
    imagePath: "",
    productName: "",
    productPageTitle: "",
    productPageDescription: "",
    productPageSlug: "",
    productPageKeyword: "",
    id: 0,
  };

  const getSubCat = (catId: number) => {
    return businessCat?.data?.filter((x: any) => x.parentCategoryId === catId);
  };

  const getRefIndex = (id: number) => {
    const arr = businessCat?.data
      ?.filter((x: any) => !x.isParentCategory)
      .map((x: any, i: any) => {
        return { id: x.id, index: i };
      });

    return arr?.find((x: any) => x.id == id)?.index;
  };

  const onDragEnd = useCallback((result:any, businessCat:any) => {
    // the only one that is required
    var businessCategory;
    if (result.destination) {
      var sourceId = result.draggableId.substring(
        result.draggableId.lastIndexOf("-") + 1,
        result.draggableId.length
      );
      var source = businessCat?.data?.filter((x: any) => x.id == sourceId)[0];
      var destination;

      if (source.isParentCategory) {
        destination = businessCat?.data
          ?.filter((x: any) => x.parentCategoryId == null)?.[
          result.destination.index - 1
        ];

        businessCategory = businessCat?.data?.filter(
          (x: any) => x.parentCategoryId == null
        );
      } else {
        businessCategory = businessCat?.data?.filter(
          (x: any) => x.parentCategoryId == source.parentCategoryId
        );

        destination = businessCat?.data
          ?.filter((x: any) => x.parentCategoryId == source.parentCategoryId)?.[
          result.destination.index - 1
        ];
      }

      var eleCategory = getUpdatedSequence(source.id,destination.id,result.source.index,result.destination.index,businessCategory)
      eleCategory=eleCategory.sort((a:any,b:any)=>a.sequence-b.sequence).map((category: any,index:any) => ({
       ...category,
        sequence:index+1
      }));
      
      updateBusinessCatSequece([...eleCategory]);
    }
  }, []);

  const Categories = (businessCat:any) => {
    var data = businessCat?.data?.filter(
      (x: any) => x.parentCategoryId == null
    );
    var minParentCatIndex = data?.reduce(
      (minObj:any, obj:any) => (obj.sequence < minObj.sequence ? obj : minObj),
      data[0]
    );
    var parentCatIndex = minParentCatIndex?.sequence
      ? minParentCatIndex?.sequence
      : 0;
    return (
      <>
        {businessCat?.data?.map((category: any, i: any) => {
          category.parentCategoryId == null;
          return (
            <div 
            key={category.id}
            >
              {category.parentCategoryId == null && (
                <Draggable
                  key={`${category.id}`}
                  draggableId={`draggable-${category.id}`}
                  index={parentCatIndex++}
                >
                  {(provided, snapshot) => (
                    <div
                      className="accordion-item mb-6"
                      key={i}
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                    >
                      <>
                        {category.isParentCategory == true ? (
                          <h2
                            className="accordion-header position-relative "
                            id={`kt_accordion_1_header_${i + 1}`}
                          >
                            <button
                              className="accordion-button fs-4 fw-semibold collapsed"
                              type="button"
                              data-bs-toggle={!isEditing ? "collapse" : null}
                              data-bs-target={`#kt_accordion_1_body_${i + 1}`}
                              aria-expanded={`${i == 0 ? true : false}`}
                              aria-controls={`kt_accordion_1_body_${i + 1}`}
                            >
                               <EditCategory
                                ref={productFormRef.current[i]}
                                category={category}
                                onEdit={() => {
                                  handleEditCategory(category);
                                }}
                                onDelete={handleDeleteCategory}
                                setEditCat={setEditCat}
                                editCat={editCat}
                              />
                            </button>
                            <div
                              className=" position-absolute align-items-center gap-4 left-4 top-0"
                              style={{ right: "119px", zIndex: "3" }}
                              {...provided.dragHandleProps}
                            >
                              <i className="fa-solid fa-grip-vertical me-4 mt-8" />
                            </div>

                            <div
                              id={`kt_accordion_1_body_${i + 1}`}
                              className="accordion-collapse collapse"
                              aria-labelledby={`kt_accordion_1_header_${i + 1}`}
                              data-bs-parent="#kt_accordion_1"
                            >
                              <Droppable
                                droppableId={`droppable-2-${category.id}`}
                              >
                                {(outerprovided, snapshot) => (
                                  <div
                                    className="accordion-body"
                                    {...outerprovided.droppableProps}
                                    ref={outerprovided.innerRef}
                                  >
                                    <div
                                      className="accordion"
                                      id="kt_accordion_2"
                                    >
                                      <div
                                        className={`draggable-zone mb-0 mb-xl-0`}
                                        ref={(el: any) => {
                                          containerRef.current[
                                            getRefIndex(category.id)
                                          ] = el;
                                        }}
                                      >
                                        {getSubCat(category.id).map(
                                          (subCat: any, count: number) => {
                                            return (
                                              <Draggable
                                                key={`${subCat.id}`}
                                                draggableId={`draggable-${i}-${category.id}-${subCat.id}`}
                                                index={count + 1}
                                              >
                                                {(provided, snapshot) => (
                                                  <div
                                                    className="accordion-item mb-6"
                                                    key={count}
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                  >
                                                    <h2
                                                      className="accordion-header position-relative"
                                                      id={`kt_accordion_2_header_${
                                                        count + 1
                                                      }`}
                                                    >
                                                      <button
                                                        className="accordion-button fs-4 fw-semibold collapsed"
                                                        type="button"
                                                        data-bs-toggle="collapse"
                                                        data-bs-target={`#kt_accordion_2_body_${
                                                          count + 1
                                                        }`}
                                                        aria-expanded={`${
                                                          count == 0
                                                            ? true
                                                            : false
                                                        }`}
                                                        aria-controls={`kt_accordion_2_body_${
                                                          count + 1
                                                        }`}
                                                      >
                                                        <EditCategory
                                                          ref={
                                                            productFormRef
                                                              .current[i]
                                                          }
                                                          category={subCat}
                                                          onEdit={
                                                            handleEditCategory
                                                          }
                                                          onDelete={
                                                            handleDeleteCategory
                                                          }
                                                          setEditCat={
                                                            setEditCat
                                                          }
                                                          editCat={editCat}
                                                        />
                                                      </button>
                                                      <div
                                                        className=" position-absolute align-items-center gap-4 left-4 top-0"
                                                        style={{
                                                          right: "119px",
                                                          zIndex: "1001",
                                                        }}
                                                        {...provided.dragHandleProps}
                                                      >
                                                        <i className="fa-solid fa-grip-vertical me-4 mt-8" />
                                                      </div>
                                                      <div
                                                        id={`kt_accordion_2_body_${
                                                          count + 1
                                                        }`}
                                                        className="accordion-collapse collapse"
                                                        aria-labelledby={`kt_accordion_2_header_${
                                                          count + 1
                                                        }`}
                                                        data-bs-parent="#kt_accordion_2"
                                                      >
                                                        <ProductListing
                                                          category={subCat}
                                                          setShowForm={
                                                            setShowForm
                                                          }
                                                          handleDeleteProduct={
                                                            handleDeleteProduct
                                                          }
                                                          handleEditProduct={
                                                            handleEditProduct
                                                          }
                                                          categoryType={
                                                            categoryType
                                                          }
                                                          containerRef={
                                                            containerRef
                                                          }
                                                          businessCat={
                                                            businessCat
                                                          }
                                                          i={i}
                                                        />
                                                      </div>
                                                    </h2>
                                                  </div>
                                                )}
                                              </Draggable>
                                            );
                                          }
                                        )}
                                      </div>
                                    </div>
                                    {outerprovided.placeholder}
                                  </div>
                                )}
                              </Droppable>
                            </div>
                          </h2>
                        ) : (
                          <h2
                            className="accordion-header position-relative "
                            id={`kt_accordion_1_header_${i + 1}`}
                          >
                            <button
                              className="accordion-button fs-4 fw-semibold collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target={`#kt_accordion_1_body_${i + 1}`}
                              aria-expanded={`${i == 0 ? true : false}`}
                              aria-controls={`kt_accordion_1_body_${i + 1}`}
                            >
                             <EditCategory
                                ref={productFormRef.current[i]}
                                category={category}
                                onEdit={handleEditCategory}
                                onDelete={handleDeleteCategory}
                                setEditCat={setEditCat}
                                editCat={editCat}
                              />
                            </button>
                            
                            <div
                              className=" position-absolute align-items-center gap-4 left-4 top-0"
                              style={{ right: "119px", zIndex: "3" }}
                              {...provided.dragHandleProps}
                            >
                              <i
                                className="fa-solid fa-grip-vertical me-4 mt-8"
                                // {...provided.dragHandleProps}
                              />
                            </div>
                            <div
                              id={`kt_accordion_1_body_${i + 1}`}
                              className="accordion-collapse collapse"
                              aria-labelledby={`kt_accordion_1_header_${i + 1}`}
                              data-bs-parent="#kt_accordion_1"
                            >
                              <ProductListing
                                category={category}
                                setShowForm={setShowForm}
                                handleDeleteProduct={handleDeleteProduct}
                                handleEditProduct={handleEditProduct}
                                categoryType={categoryType}
                                containerRef={containerRef}
                                businessCat={businessCat}
                                i={i}
                              />
                            </div>
                          </h2>
                        )}
                      </>
                    </div>
                  )}
                </Draggable>
              )}

              <CanvasModal
                cancelFun={() => {
                  setShowForm({ id: null, proAdd: false });
                  setEditProduct(false);
                }}
                cancelBtn="Close"
                show={
                  showForm.proAdd && showForm.id == category.id && productById
                }
                onHide={() => {
                  setShowForm({ id: null, proAdd: false });
                  setEditProduct(false);
                }}
                isButtons={false}
                // scrollable={true}
                dialogClassName="modal-lg"
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    <div className="modal-title h4">
                      {" "}
                      {`${editProduct ? "Edit" : "Add"}`} Product
                    </div>
                  </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                  <Formik
                    initialValues={
                      editProduct
                        ? productById && {
                            ...productById,
                            productPageTitle: productById.productName,
                            productPageSlug:
                              productById.productPageSlug ||
                              productById.productName
                                .replace(/[.\s]/g, "-")
                                .toLowerCase(),
                          }
                        : initialValues
                    }
                    onSubmit={(values, { resetForm }) => {
                      handleSubmit(values, resetForm, category.id);
                    }}
                    enableReinitialize
                    validationSchema={validationSchema}
                    validateOnBlur={submitCount > 0 ? true : false}
                    validateOnChange={submitCount > 0 ? true : false}
                  >
                    {({
                      values,
                      setFieldValue,
                      touched,
                      errors,
                      setFieldError,
                      setFieldTouched,
                      submitForm,
                      submitCount,
                    }) => {
                      return (
                        setSubmitCount(submitCount),
                        (
                          <div>
                            <fieldset disabled={loadingAddProduct}>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6 required"
                                  htmlFor={`productName`}
                                >
                                  {categoryType} Name
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <Field
                                    type="text"
                                    name={`productName`}
                                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                      touched["productName"] &&
                                      errors["productName"] &&
                                      "is-invalid inValidBorder"
                                    }`}
                                    autoFocus
                                    placeholder={`${categoryType} Name`}
                                    onChange={(e: any) => {
                                      setFieldError("productName", "");
                                      setFieldValue(
                                        `productName`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        `productPageTitle`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        "productPageSlug",
                                        setSlug(e.target.value)
                                      );
                                    }}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`productName`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6 required"
                                  htmlFor={`image`}
                                >
                                  Image
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <InputImage
                                    name={`image`}
                                    disabled={false}
                                    setFieldValue={setFieldValue}
                                    defaultValue={useMemo(() => {
                                      return values.image
                                        ? values.image
                                        : getCachedImage(values.imagePath);
                                    }, [values.imagePath, values.image])}
                                    acceptableFileType={".jpg, .jpeg"}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`image`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-12 col-form-label fw-bold fs-6 required"
                                  htmlFor={`description`}
                                >
                                  Description
                                </label>
                                <div className="col-lg-12 fv-row">
                                  <div style={{ position: "relative" }}>
                                    <CKEditor
                                      // @ts-ignore
                                      editor={Editor}
                                      data={values?.description}
                                      onChange={(event, editor) => {
                                        const data = editor.getData();
                                        setFieldValue(`description`, data);
                                      }}
                                      onReady={(editor) => {
                                        MyCustomUploadAdapterPlugin(editor);
                                      }}
                                      config={{
                                        toolbar: ckEditorToolbar,
                                      }}
                                      onFocus={(event, editor) => {}}
                                      onBlur={() => {
                                        setFieldValue(
                                          "productPageDescription",
                                          stripHtml(values.description)
                                        );
                                      }}
                                    />
                                    <Ai
                                      callback={(
                                        e: string,
                                        meta_keywords: string
                                      ) => {
                                        if (e.length > 0) {
                                          setFieldValue(
                                            "description",
                                            e.replace(/(?:\r\n|\r|\n)/g, "<br>")
                                          );
                                          setFieldValue(
                                            "productPageDescription",
                                            getNCharacters(e, 160)
                                          );
                                        }
                                        meta_keywords?.length > 0 &&
                                          setFieldValue(
                                            "productPageKeyword",
                                            meta_keywords
                                          );
                                      }}
                                      data={{
                                        context_key: "product",
                                        context: values.productName,

                                        // one_line_explain:
                                        //   brandInfo?.data
                                        //     ?.siteOneLineDescription,
                                        // category:
                                        //   brandInfo?.data?.businessType,
                                        // company_type:
                                        //   brandInfo?.data?.businessType,
                                        // company_name:
                                        //   brandInfo?.data?.companyName,
                                        total_number_of_words: 400,
                                        keywords: "",
                                        number_of_paragraphs: 2,
                                        // location: getCommaSeparatedString(
                                        //   locationList?.data,
                                        //   "name"
                                        // ),
                                        number_of_keywords: 5,
                                        custom_page: 1,
                                      }}
                                      isValidationNeeded={
                                        values.productName === ""
                                      }
                                      dataLossConfirm={
                                        !isEmpty(values.description)
                                      }
                                      validateCallback={() => {
                                        setFieldError(
                                          "productName",
                                          "Name is Required"
                                        );
                                        setFieldTouched("productName", true);
                                      }}
                                      style={{
                                        position: "absolute",
                                        bottom: 5,
                                        right: 0,
                                      }}
                                      field={[
                                        {
                                          name: "extra_details",
                                          type: "textarea",
                                          placeholder: `Add more ${categoryType} Details`,
                                          rows: 6,
                                        },
                                      ]}
                                      previewEdit={true}
                                    />
                                  </div>

                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`description`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6"
                                  htmlFor={`price`}
                                >
                                  Price and Unit
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <Field
                                    name={`price`}
                                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                      touched["price"] &&
                                      errors["price"] &&
                                      "is-invalid inValidBorder"
                                    }`}
                                    placeholder={`Price- Ex. Rs.200/kg or Starting From INR 5000 per person`}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`price`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6"
                                  htmlFor={`buttonText`}
                                >
                                  Button Text
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <Field
                                    type="text"
                                    name={`buttonText`}
                                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                      touched["link"] &&
                                      errors["link"] &&
                                      "is-invalid inValidBorder"
                                    }`}
                                    placeholder={`Button Text`}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`buttonText`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6"
                                  htmlFor={`buttonLink`}
                                >
                                  Button Link
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <Field
                                    type="text"
                                    name={`buttonLink`}
                                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                      touched["link"] &&
                                      errors["link"] &&
                                      "is-invalid inValidBorder"
                                    }`}
                                    placeholder={`Button Link`}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`buttonLink`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row  mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6"
                                  htmlFor={`customPageKeyWord`}
                                >
                                  Display
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <div className="form-check form-check-custom form-check-solid  d-flex fw-semibold align-items-center justify-content-start">
                                    <Field
                                      name="displayOnHome"
                                      type="checkbox"
                                      className="form-check-input"
                                      id="displayOnHome"
                                    />
                                    <label
                                      className="form-check-label fs-6 m-0 ms-2 me-9"
                                      htmlFor="displayOnHome"
                                    >
                                      On Home
                                    </label>
                                  </div>
                                </div>
                              </div>

                              <SeoFields
                                titleField="productPageTitle"
                                descField="productPageDescription"
                                keywordField="productPageKeyword"
                                slugField="productPageSlug"
                              />
                              <div className="d-flex align-items-center justify-content-end mt-7">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  disabled={loadingAddProduct}
                                  onClick={submitForm}
                                >
                                  {loadingAddProduct ? SAVING : "Save"}
                                </button>
                              </div>
                            </fieldset>
                          </div>
                        )
                      );
                    }}
                  </Formik>
                </Modal.Body>
              </CanvasModal>

            </div>
          );
        })}
      </>
    );
  };

  return (
    <>
      <div className="d-flex justify-content-between mb-6 align-items-center  mt-3">
        <h3 className="card-title align-items-start flex-column m-0">
          <span className="card-label fw-bold fs-3 mb-1">
            {brandInfo.data.businessType} Categories
          </span>
        </h3>
        <div className="card-toolbar">
          <AddCategory disable={(loadingBusinessCat || isDeleteItem) ? true : false} setIsCatAdd={setIsCatAdd} isCatAdd={isCatAdd} />
        </div>
      </div>

      {loadingBusinessCat || isDeleteItem ? (
        <Loader fullScreen />
      ) : errBusinessCat ? (
        <div className="text-danger fs-6 text-center">{errBusinessCat}</div>
      ) : (
        <>
          <DragDropContext
            onDragEnd={(result) => {
              onDragEnd(result, businessCat);
            }}
          >
            <>
              <Droppable droppableId="droppable-1" type="category">
                {(provided, snapshot) => (
                  <div
                    className="accordion"
                    id="kt_accordion_1"
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                  >
                    <>{Categories(businessCat)}</>
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </>
          </DragDropContext>
        </>
      )}
      <div className="d-flex justify-content-center mb-6 align-items-center  mt-3">
        <div className="card-toolbar">
        <AddCategory disable={(loadingBusinessCat || isDeleteItem) ? true : false} setIsCatAdd={setIsCatAdd} isCatAdd={isCatAdd} />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingBusinessCat: state.getBusinessCatReducer.loading,
    businessCat: state.getBusinessCatReducer.businessCat,
    errBusinessCat: state.getBusinessCatReducer.error,

    proByCatId: state.getProductByCatIdReducer.proByCatId,
    errProByCatId: state.getProductByCatIdReducer.error,
    loadingProByCatId: state.getProductByCatIdReducer.loading,

    addCatLoading: state.addBusinessCatReducer.loading,
    loadingAddProduct: state.addProductReducer.loading,

    businessCatById: state.getBusinessCatByIdReducer.businessCatById,
    productById: state.ProductReducer.productsByCatagory,
    brandInfo: state.addBrandInfoReducer.res,
    locationList: state.getUserLocationReducer.userLocationList,
    details: state.loginDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBusinessCat: (callback: any) => dispatch(getBusinessCatAction(callback)),
    getBusinessCatById: (id: any) => dispatch(getBusinessCatByIdAction(id)),
    addBusinessCat: (data: any, callback: Function) =>
      dispatch(addBusinessCatAction(data, callback)),
    updateBusinessCatSequece: (data: any) =>
      dispatch(updateBusinessCatSequenceAction(data)),
    deleteBusinessCat: (id: any, callback: Function) =>
      dispatch(deleteBusinessCatAction(id, callback)),

    getProductByCatId: (id: any) => dispatch(getProductByCatIdAction(id)),
    getProductById: (id: any) => dispatch(getProductByIdAction(id)),
    deleteProduct: (id: any, callback: Function) =>
      dispatch(deleteProductAction(id, callback)),
    addProduct: (data: any, callback: Function) =>
      dispatch(addProductAction(data, callback)),

    setCategorySequence: (data: any) =>
      dispatch(businessCatSequenceAction(data)),
    setProductSequence: (data: any) => dispatch(productSequenceAction(data)),
    getBrandInfo: (id: any) => dispatch(getBrandInfoAction(id && id)),

    getUserLocation: () => dispatch(getUserLocationAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ProductService);
