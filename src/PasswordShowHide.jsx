import React, { useState } from 'react';

function App() {

  const [show, setShow] = useState(false);

  return (
    // <div>

    //   <input
    //     type={show ? "text" : "password"}
    //     placeholder="Password"
    //   />

    //   <button onClick={() => setShow(!show)}>
    //     {show ? "Hide" : "Show"}
    //   </button>

    // </div>
    <div>
    <input type={show ? "text" : "password"} placeholder="Password"/>
    <button onClick={()=> setShow(!show)}>
        {show ? "hide" : "show"}
    </button>
    </div>
    
    
  );
}

export default App;