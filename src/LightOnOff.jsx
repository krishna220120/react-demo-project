import react, {useState} from "react";
function LightOnOff(){
   const[light,setLight] = useState(false);
    return(
        <div>
           {light && <p>Light On</p> || <p>Light</p>}
            <button onClick={()=>setLight(true)}>Light On</button>
            <button onClick={()=>setLight(false)}>Light Off</button>
        </div>
    )
}
export default LightOnOff