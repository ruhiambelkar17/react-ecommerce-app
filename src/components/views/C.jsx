import {useContext} from "react";
import myContext from "./Context";

export default function C() {
    const data = useContext(myContext);
  return (
    <div>
      <h1>C Component: {data.length} products</h1>
    </div>
  )
}