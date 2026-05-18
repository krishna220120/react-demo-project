import React from "react";

import { useState } from "react";
 function App(){
    const[color,setColor] = useState("")
        return(
        <div style={{backgroundColor:color,height:"10vh"}}>
            <button onClick={()=> setColor('red')}>Red</button>
            <button onClick={()=> setColor('Blue')}>Blue</button>
            <button onClick={()=> setColor('Yellow')}>Yellow</button>
        </div>
    );
  }
  export default App