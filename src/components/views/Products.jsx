import { useState } from "react";
import myContext from "./Context";
import A from "./A";

export default function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Product 1", price: 10 },
    { id: 2, name: "Product 2", price: 20 },
    { id: 3, name: "Product 3", price: 30 },
  ]);
  return (
    <div>
      <h1>Products</h1>
      <myContext.Provider value={products}>
        <A />
      </myContext.Provider>
    </div>
  )
}