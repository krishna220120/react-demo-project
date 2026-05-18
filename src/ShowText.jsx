import { useState } from "react";
function ShowText(){
    const[show,setShow]=useState(false);
    return(
        <div>
          
            {show && <p>Krishna</p>}
            {/* <button onClick={()=>setShow(show)}> SHOW </button> */}
            <button onClick={()=>setShow(true)}>
                Show
            </button>

             <button onClick={()=>setShow(false)}>
                Hide
            </button>

        </div>
    )
}
export default ShowText;

   