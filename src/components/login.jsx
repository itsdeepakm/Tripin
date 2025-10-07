import './login.css'
import { Link,useNavigate } from "react-router-dom";
import {  useState } from "react";
export default function Login() {
   
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    const naviagte=useNavigate();
    const handleinputChange = (e) => {
        console.log(e.target.value);
        console.log(e.target.name);
        if(e.target.name==="email"){
            setemail(e.target.value);
        }   
        if(e.target.name==="password"){
            setpassword(e.target.value);
        }
    } 
    const handlesubmit=(e)=>{
        e.preventDefault();
        let getdata=JSON.parse(localStorage.getItem("user"));
        console.log(getdata);
         const user = getdata.find(
      (item) => item.email === email && item.password === password
    );
    if(user){
        alert("Login Successful");
        naviagte("/home");
    }
    else{
        alert("Invalid Credentials");
    }
    }       
    return <>
     <div className="logindiv">
        <form onSubmit={handlesubmit}>
        <h1>Login</h1>
        <input type="text" name='email' placeholder='email' className='input-field' onChange={handleinputChange}/>
        <div></div>
        <input type="password" name='password' placeholder='Password' className='input-field' onChange={handleinputChange}/>
        <div></div>
        <button type="submit">Login</button>
        <div></div>
        <Link to="/register">
  <button className="register-btn">Register</button>
</Link>
         </form>
     </div>
    </>
}