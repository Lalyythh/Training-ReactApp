import React, { Component } from 'react'
import Spiderman from '../shared/images/Spiderman.jpg'
import Batman from '../shared/images/Batman.jpg'

class ToggleImage extends Component {
    constructor(){
    super();
    this.state={
        show:true
    };
    }

     toggle=()=>{
        this.setState({
            show:!this.state.show
        })
    }
  render() {

     let imagelink;
     if(this.state.show){
        imagelink=Spiderman
     }
     else{
        imagelink=Batman
     }
    return (
      <div>
        <h1>This is task - 4 : Toggle images</h1>
        <img  src={imagelink} alt="img" className='img1'/><br></br>
        <button onClick={this.toggle} className='but1'>Toggle Image</button>
      </div>
    )
  }
}

export default ToggleImage