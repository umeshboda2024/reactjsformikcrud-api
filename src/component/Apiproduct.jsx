import React, { useState } from "react";
import axios from "axios";

const Apiproduct = () => {
  const [list, setlist] = useState([]);
  axios
    .get("https://dummyjson.com/products")
    .then((res) => {
      setlist(res.data.products);
    })
    .catch((error) => {
      console.log(error);
    });
  return (
    <div>
      <table border={1}>
        <tr>
          <td>id</td>
          <td>title</td>
          <td>description</td>
          <td>category</td>
          <td>price</td>
          <td>tags</td>
          <td>brand</td>
          <td>sku</td>
          <td>weight</td>
          {/* <td>width</td>
            <td>height</td>
            <td>depth</td> */}
          <td>
            dimensions
            <tr>
              <td>width</td>
              <td>height</td>
              <td>depth</td>
            </tr>
          </td>
          <td>
            reviews
            <td>rating</td>
            <td>comment</td>
            <td>date</td>
            <td>reviewerName</td>
            <td>reviewerEmail</td>
          </td>
          <td>returnPolicy</td>
          <td>minimumOrderQuantity</td>
          <td>meta
            <td>createdAt</td>
            <td>updatedAt</td>
            <td>barcode</td>
            <td>qrCode</td>
          </td>
        </tr>

        {list.map((item) => {
          return (
            <tr>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.description}</td>
              <td>{item.category}</td>
              <td>{item.price}</td>
              <td>{item.tags?.join(",")}</td>
              <td>{item.brand}</td>
              <td>{item.sku}</td>
              <td>{item.weight}</td>
              <td>
                <tr>
                  <td> {item.dimensions?.width}</td>
                  <td>{item.dimensions?.height}</td>
                  <td>{item.dimensions?.depth}</td>
                </tr>
              </td>
              <td>{item.reviews.map((item)=>{
                return(
                  <>
                   <tr>
                    <td>{item.rating}</td>
                    <td>{item.comment}</td>
                    <td>{item.date}</td>
                    <td>{item.reviewerName}</td>
                    <td>{item.reviewerEmail}</td>
                   </tr>
                   
                  </>
                 
                  
                )
                
              })}
               
              </td>
              <td>{item.returnPolicy}</td>
              <td>{item.minimumOrderQuantity}</td>
              <td>
                <tr>
                  <td>{item.meta.createdAt}</td>
                  <td>{item.meta.updatedAt}</td>
                  <td>{item.meta.barcode}</td>
                  <td>{item.qrCode}</td>
                </tr>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
};

export default Apiproduct;
