import React, { useState } from "react";

function LikeButton() {
    const [like, setLike] = useState(false);

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <button
                onClick={() => setLike(!like)}
                style={{
                    fontSize: "40px",
                    border: "none",
                    background: "none",
                    cursor: "pointer"
                }}
            >
                {like ? "❤️" : "🤍"}
            </button>

            <h2>{like ? "Liked" : "Not Liked"}</h2>
        </div>
    );
}

export default LikeButton;