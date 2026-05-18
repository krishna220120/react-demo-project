import React from "react";

import { useState } from "react";

function ShowHide(){
    const [show, setShow] = useState(true);
    return(
        <div>
            <h1>Show Hide</h1>
            {show ? <p>Hello</p> : <p>Bye</p>}
            <button onClick={()=>setShow(!show)}>Toggle</button>
        </div>
    )
}
export default ShowHide