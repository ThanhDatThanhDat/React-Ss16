import React, { Component} from 'react'

type User={
    name:string,
    email:string,
    age:string,
}
type InitialSate={
    user:User,
    mess:string,
     check:boolean,
}
export default class Exercise05 extends Component<object,InitialSate> {
    constructor(props:object){
        super(props);
        this.state={
            user:{
                name:"",
                email:'',
                age:"",
            },
            check:false,
            mess:"",
        }
    }
    handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(this.state.user.email.includes("@")){
            if(Number(this.state.user.age)<0){
                this.setState({mess:"Tuoi khong duoc am"})
            }else{
                this.setState({check:true,mess:''})

            }
        }else{
            this.setState({mess:"Email khong hop le"})
        }
    }
    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        this.setState({user:{...this.state.user,[name]:value}})
    }
    handleClick=()=>{
        this.setState({
            user:{
                name:'',
                email:'',
                age:"",
             },
             check:false
        })
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h3>Nhập thông tin người dùng</h3>
            <input type="text" name='name' placeholder='Ho ten' value={this.state.user.name} onChange={this.handleChange}/><br />
            <input type="text" name='email' placeholder='Email' value={this.state.user.email} onChange={this.handleChange}/><br />
            <input type="text" name='age' placeholder='Tuoi' value={this.state.user.age} onChange={this.handleChange}/><br /><br />
            <button id='intel'>Gui</button><button id='intel' type='button' onClick={this.handleClick}>Xoa tat ca</button>
            <p>{this.state.mess}</p>
            <div style={{whiteSpace: "pre-line"}}>{this.state.check?`Thong tin da nhap:\nHo va ten: ${this.state.user.name}\n Email: ${this.state.user.email}\n Tuoi: ${this.state.user.age}`:''}</div>
        </form>
      </div>
    )
  }
}
