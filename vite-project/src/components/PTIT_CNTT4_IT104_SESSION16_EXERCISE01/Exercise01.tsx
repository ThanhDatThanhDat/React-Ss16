import React, { Component } from 'react'


type InitialState = {
    subject:string[]
}

export default class Exercise01 extends Component <object, InitialState>{
    constructor(props:object){
        super(props);
        this.state = {
            subject:["Toán", "Văn", "Anh", "Hóa", "Sinh"]
        }
    }
  render() {
    return (
        <div>
        <h2>Danh sách môn học</h2>
        <ul>
            {this.state.subject.map((value, index) => (
            <li key={index}>{value}</li>
            ))}
        </ul>
        </div>
    );
    }

}
