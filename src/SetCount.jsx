import { useState } from "react";
function SetCount(){
   let [count,setcount] = useState(0);
    return(
      <div>
         <h1>{count+1}</h1>
        <button onClick={()=>setcount(count+1)}>
          +
        </button>
        <button onClick={()=>setcount(count-1)}>
          -
        </button>
      </div>  
    )
}
export default SetCount
