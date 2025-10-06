
import "./register.css"
import { Link } from "react-router-dom";
export default function Register(){


    return <>
       <div className="registerdiv">
        <h1>Register</h1>
        <input type="text" placeholder='Username' className='input-field'/>
        <div></div>
        <input type="email" placeholder='Email' className='input-field' />      
        <div></div>
        <input type="password" placeholder='Password' className='input-field' />
        <div></div>     
        <button>Register</button>
        <div></div>
       <Link to="/login"><button>Login</button></Link>
       </div>
    </>
}