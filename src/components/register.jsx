
import "./register.css"
import { Link } from "react-router-dom";
import {  useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function Register(){
    const navigate = useNavigate();
    const userdetails={
    username:"",
    email:"",
    password:""
    }
   const [data,setdata]=useState(userdetails)
    const handleinputChange = (e) => {
        console.log(e.target.value);
        console.log(e.target.name);
        setdata({ ...data, [e.target.name]: e.target.value });
    
    };
   const handlesubmit=(e)=>{
    e.preventDefault();
    console.log(data);
    const getdata=JSON.parse(localStorage.getItem("user") || "[]");
    let arr=[];
    arr=[...getdata]
    arr.push(data)
    localStorage.setItem("user",JSON.stringify(arr));
    setdata(userdetails);
    alert("Registration Successful");
    navigate("/login");
   }

    return <>
       <div className="registerdiv">
        <h1>Register</h1>
        <form onSubmit={handlesubmit}>
        <input type="text" name="username" placeholder='Username' className='input-field' onChange={handleinputChange}/>
        <div></div>
        <input type="email" name="email" placeholder='Email' className='input-field' onChange={handleinputChange}/>      
        <div></div>
        <input type="password" name="password" placeholder='Password' className='input-field' onChange={handleinputChange}/>
        <div></div>     
        <button type="submit">Register</button>
        <div></div>
       <Link to="/login"><button>Login</button></Link>
       </form>
       </div>
    </>
}