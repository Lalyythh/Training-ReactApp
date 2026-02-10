import React, {Component} from 'react';
import constantfile from '../shared/constant/constantfile';

class ChangeImageComp extends Component{
    constructor(){
        super();
        this.state={
            show:constantfile.Batman,name:"Batman"
        };
    }
    Batman=()=>{
        this.setState({
            show: constantfile.Batman,
            name: "Batman"
        });
    }
    Spiderman=()=>{
        this.setState({
            show: constantfile.Spiderman,
            name: "Spiderman"
        });
    }
    Ironman=()=>{
        this.setState({
            show: constantfile.Ironman,
            name: "Ironman"
        });
    }

    render(){
        return (
            <div>
                <br/>
                <h1>This is Task 5 - Changing Images </h1>
                <div style={{ textAlign: 'center' }}>
                    <h2>{this.state.name}</h2>
                    <img
                        src={this.state.show}
                        alt={this.state.name}
                        style={{ width: 300, height: 'auto', display: 'block', margin: '0 auto' }}
                    />
                    <div style={{ marginTop: 20 }}>
                        <button onClick={this.Spiderman}>Spiderman</button>
                        <button onClick={this.Batman} style={{ marginLeft: 8 }}>Batman</button>
                        <button onClick={this.Ironman} style={{ marginLeft: 8 }}>Ironman</button>
                    </div>
                </div>
            </div>
        )
    }


}

export default ChangeImageComp;