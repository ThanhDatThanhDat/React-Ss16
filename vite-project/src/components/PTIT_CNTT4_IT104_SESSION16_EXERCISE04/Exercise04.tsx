import React, { Component } from 'react'

type InitialState = {
    count: number
}

export default class Exercise04 extends Component <object, InitialState>{
    constructor(props:object){
        super(props);
        this.state = {
            count: 0
        }
    }
    handleClick=()=>{
        this.setState({
            count: this.state.count + 1
        })
    }
  render() {
    return (
      <div>
        <h2>Số lần click : {this.state.count}</h2>
        <button id='intel' onClick={this.handleClick}>Click me</button>
      </div>
    )
  }
}
