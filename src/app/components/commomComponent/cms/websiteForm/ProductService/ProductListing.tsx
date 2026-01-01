import {useState } from 'react';
import ProductCard from "./ProductCard";
import { productSequenceAction } from '@src/app/reducers/cmsReducers/websiteForm/websiteFormAction';
import { connect } from "react-redux";
import { getUpdatedSequence } from './productHelper';
interface props {
  category: any;  
  setShowForm: any;
  businessCat: any;
  handleDeleteProduct: Function;
  handleEditProduct: Function;
  categoryType: any;
  containerRef: any;
  i: any;
  setProductSequence?: any;
}

const ProductListing = ({
  category,
  setShowForm,
  handleDeleteProduct,
  handleEditProduct,
  categoryType,
  containerRef,
  businessCat,
  i,
  setProductSequence
}: props) => {

  // custom draggable
  const[products,setProducts]=useState(category.products);
  var TargetId:any;
  function onDragStart(e:any, id:any, index:any) {
    e.dataTransfer.setData("id", id);
    e.dataTransfer.setData("StartIndex", index);
  }
  function onDropItem(e:any, id:any) {
    TargetId = id;
  }
  function onDragOver(e:any) {
    e.preventDefault();
  }
  function onDrop(e:any, key:any) {
    let id = e.dataTransfer.getData("id");
    //"Category Id "= key
    //"Start "= id
    //"End "= TargetId

    var startIndex = products.filter((product:any)=>product.id==id)[0].sequence;
    var endIndex = products.filter((product:any)=>product.id == TargetId)[0].sequence;

    var updatedSequence = getUpdatedSequence(id,TargetId,startIndex,endIndex,products);

    setProducts(updatedSequence.sort((a:any,b:any)=>a.sequence-b.sequence).map((product: any,index:any) => ({
      ...product,
      sequence:index+1
    })))
    const updateSequence = updatedSequence.sort((a:any,b:any)=>a.sequence-b.sequence).map((product: any,index:any) => ({
      id: product.id,
      sequence:index+1
    }));
    setProductSequence(updateSequence);
}
  return (
    <div  
     key={category.id}
      className={`row ${true ? "mb-0 mb-xl-0" : ""}`}
    onDragOver={(e) => onDragOver(e)} onDrop={(e) => onDrop(e, category.id)}
    >
      {products && (
        <>
          {products.sort((a:any,b:any)=>a.sequence-b.sequence).map((product: any, index: any) => (
            <span className=' col-lg-3 draggable col-md-4 col-sm-6 col-12 m-lg-6 m-md-6' 
            onDragStart={(e) => onDragStart(e, product.id, index)}
            onDrop={(e) => onDropItem(e, product.id)}
            draggable>
            <ProductCard
              key={product.id}  // Add a key prop for each child in the list
              handleDeleteProduct={handleDeleteProduct}
              handleEditProduct={handleEditProduct}
              product={product}
              category={category}
              categoryType={categoryType}
              index={index}
              i={i}
            />
            </span>
          ))}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 m-lg-6 m-md-6">
            <div className="min-h-sm-300px card rounded border border-gray-300">
              <div className="product-add-card m-lg-auto my-6 mx-auto">
                <a
                  onClick={async () => {
                    setShowForm({
                      id: category.id,
                      proAdd: true,
                    });
                    await containerRef.current[i]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                      inline: "nearest",
                    });
                  }}
                  className="border border-dashed border-primary rounded bg-light-primary btn-active-primary btn"
                >
                  <i className="fa-solid fa-plus p-0"></i>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// export default React.memo(ProductListing);

const mapStateToProps = (state: any) => {
  return {}}
const mapDispatchToProps = (dispatch: any) => {
  return {
    setProductSequence: (data: any) => dispatch(productSequenceAction(data)),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ProductListing);