import React from "react";
import "./Sidebar.css"

function Sidebar (){
    return(
        
        <div className="Sidebar">
            <h1>My Chat</h1>
            <div className="Nav">
            <div className="list">Home</div>
            <div className="list">Project</div>
            <div className="list">Analytics</div>
            <div className="list">Dashboard</div>
            </div>
        </div>
    )
}


export default Sidebar