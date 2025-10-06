import './login.css'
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
        <button>Register</button>
     </div>
    </>
}