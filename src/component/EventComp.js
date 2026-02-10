import React, { Component } from "react";

class EventComp extends Component{

    greet = () => {
        window.alert("Good Morning Guys")

    }
    welcome=(...std)=>{
        window.alert(`Welcome You ${std} in my React Sesson. `)
    }
    render(){
        return <div>
            <h2>This is Event Component</h2>
            <button type ="button" onClick={this.greet}>Greet</button>
            <button type ="button" onClick={()=>this.greet()}>Greet</button>
            <button type ="button" onClick={()=>this.welcome("Stephan","Balaji")}>Welcome</button>
            <h2 onMouseOver={()=>this.welcome("Trainer")}>Hover Mouse Over Me</h2>
        </div>
    }
}

export default EventComp;