import React, { Component } from 'react'

type InitialState = {
    isLoggedIn:boolean
}

export default class Exercise02 extends Component <object, InitialState>{
    constructor(props: object){
        super(props);
        this.state = {
            isLoggedIn: false
        }
    }
    handleClick=()=>{
        this.setState({isLoggedIn:!this.state.isLoggedIn})
    }
  render() {
    return (
      <div>
            <h2></h2>
            <p>{this.state.isLoggedIn?"Xin chào user":"Vui lòng đăng nhập để tiếp tục"}</p>
            <button onClick={this.handleClick}>{this.state.isLoggedIn?"Đăng xuất":"Đăng nhập"}</button>
      </div>
    )
  }
}
