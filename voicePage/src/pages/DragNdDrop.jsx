import React from "react";
import AudioDropper from "../components/DragDrop";

const Drag = () => {
    return (
        <div>
            <div>
                <h1>Audio Analysis</h1>
            </div>

            <div>
                <p>Upload financial meeting recordings or record directly</p>
            </div>

            <br />

            <div>
                📎 Upload your financial meeting .mp3 or record a new message
            </div>

            <div>
                <AudioDropper />
            </div>
            <br />
            <div>
                <button>Analyse</button>
            </div>

        </div>
    );
};

export default Drag;
