import React, { useState, useEffect } from 'react';
function Textbox(){
    const[name,setName]= useState("")
    return(
        <div>
            <input type="text" placehoder="Enter Name" onChange={(e)=>setName(e.target.value)}></input>
            <h1>{name}</h1>
        </div>
    )
}
export default Textbox;