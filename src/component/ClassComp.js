import React, {Component} from "react";

class ClassComp extends Component{
    render(){
    return <div>
        <h2>This is Lalith Kishore</h2>
         <p>He is <strong>{this.props.ename}</strong></p>
        <p>Programmer Analyst  <strong>{this.props.epost}</strong></p>
        </div>
}
}

export default ClassComp;

