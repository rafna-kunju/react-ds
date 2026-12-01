import React from 'react'
import './login.css';
import { useState } from 'react'
import {useNavigate} from "react-router-dom"
import axios from 'axios';

function Login() {
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  async function handleLogin(){
    try {
      const res = await axios.post("http://localhost:5000/login",{
        email,
        password
      });
      alert(res.data.message);
      navigate("/home");
    } catch (error) {
      alert(error);
    }
  }
  return (
    <>
    <div className="login-det">
    <div className='details'>
        <h1>Sign In</h1>
        <input type="email" placeholder='Enter Email id' onChange={(e)=>setEmail(e.target.value)} ></input>
        <input type="password" placeholder='Enter password'onChange={(e)=>setPassword(e.target.value)}></input>
        <button onClick={handleLogin}> Sign In </button>
    </div>
    </div>
    </>
  )
}

export default Login  