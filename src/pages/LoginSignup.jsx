import React from 'react'
import '../css/LoginSignup.css'

const LoginSignup = () => {
  return (
    <div className='login-singup'>
      <div className='login-signup-container'>
        <h1>Sign Up</h1>
        <div className='login-signup-fields'>
          <input type="text" placeholder='Enter Your Name' />
          <input type="email" placeholder='Enter Your Email' />
          <input type="password" placeholder='Enter Your Password' />
        </div>
        <button>Continue</button>
        <p className='login-signup-login'>
          Already have an account ? <span>Login here</span>
        </p>
        <div className='login-signup-agree'>
          <input type="checkbox" />
          <p>By contanuing, i agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
