import { KTSVG } from "@src/_metronic/helpers";
import { replaceImage } from "@src/app/helpers/helperFunction";
import React from "react";

interface props {
  handleEditProduct: Function;
  handleDeleteProduct: Function;
  product: any;
  category: any;
  categoryType: any;
  i: number;
  index: number;
}

const ProductCard = ({
  handleEditProduct,
  handleDeleteProduct,
  product,
  categoryType,
  category,
  index,
  i,
}: props) => {
  return (
    <div
      key={index}
      className=""
      data-id={product.id}
    >
      <div
        className={`card border  min-h-250px min-h-sm-300px draggable-handle ${
          product.displayOnHome ? "border-primary" : ""
        } `}
      >
        <div className="card-header border-0 p-5 flex-nowrap">
          <h3 className="card-title align-items-start flex-column text-truncate card-heading">
            <span className="card-label text-truncate overflow-hidden w-100 fw-bold fs-4 mb-1">
              {product.productName}
            </span>
            <span className="text-muted fw-semibold fs-7">
              {category.categoryName}
            </span>
          </h3>
          <div className="card-toolbar card-btn flex-nowrap justify-content-end align-items-start">
            <button
              type="button"
              className="btn btn-sm btn-color-muted text-hover-warning p-0 no-drag"
              onClick={() => handleEditProduct(product.id, category, i)}
              title="Edit"
            >
              <KTSVG
                path="/media/icons/duotune/art/art005.svg"
                className="w-10px svg-icon-3"
              />
            </button>
            <button
              type="button"
              className="btn btn-sm btn-color-muted text-hover-danger p-0 no-drag"
              onClick={() => handleDeleteProduct(product.id)}
              title="Delete"
            >
              <KTSVG
                path="/media/icons/duotune/general/gen027.svg"
                className="svg-icon-3 me-0"
              />
            </button>
          </div>
        </div>

        <div className="d-flex flex-column">
          <div className="d-flex justify-content-center align-items-center">
            <div className="product-card-img-wrapper">
              <img
                alt={`${categoryType} img`}
                src={`${product.imagePath}?v=${Math.random()}`}
                onError={(err: any) => replaceImage(err)}
                className="object-fit-cover product-img rounded"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
