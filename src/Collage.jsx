import React, { useState, useEffect } from 'react';

function Collage() {
  const [count, setCount] = useState(0);



  return (
    <div>
      <h1>{count+1}</h1>
      <button onClick={()=>setCount(count+1)}>Increase</button>
         <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  );
}

export default Collage;
