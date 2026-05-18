import React, { useState } from "react";

function InputName() {
    const [name, setName] = useState("");

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <input
                type="text"
                placeholder="Enter Name"
                onChange={(e) => setName(e.target.value)}
            />

            <h1>Hello {name}</h1>
        </div>
    );
}

export default InputName;