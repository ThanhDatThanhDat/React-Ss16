import React, { Component } from 'react'

type Color = {
    lable:string,
    name: string
}

type InitialState = {
    colors:Color[]
}

export default class Exercise03 extends Component <object, InitialState>{
    constructor(props:object){
        super(props);
        this.state = {
            colors:[
                {lable: "Primary", name: "blue"},
                {lable: "Secondary", name: "gray"},
                {lable: "Success", name: "green"},
                {lable: "Warning", name: "orange"},
                {lable: "Danger", name: "red"},
                {lable: "Info", name: "skyblue"},
                {lable: "Light", name: "white"},
                {lable: "Dark", name: "black"},
            ]
        }
    }
  render() {
    return (
      <div>
        {this.state.colors.map((color, index)=>(
            <button id='intel' style={{backgroundColor: color.name}} key={index}>{color.lable}</button>
        ))}
        <a href="">Link</a>
      </div>
    )
  }
}
