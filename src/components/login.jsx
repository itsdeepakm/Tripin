import './login.css'
import { Link } from "react-router-dom";
export default function Login() {

    return <>
     <div className="logindiv">
        <h1>Login</h1>
        <input type="text" placeholder='Username' className='input-field'/>
        <div></div>
        <input type="password" placeholder='Password' className='input-field' />
        <div></div>
        <button>Login</button>
        <div></div>
        <Link to="/register">
  <button className="register-btn">Register</button>
</Link>

     </div>
    </>
}