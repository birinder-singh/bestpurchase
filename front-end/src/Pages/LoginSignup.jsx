import React, { useState } from 'react'
import './CSS/LoginSignup.css'
import { useNavigate } from 'react-router-dom'

const LoginSignup = () => {
  const navigate = useNavigate();
  const [state, setState] = useState('Login');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: ''
  });
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const validateForm = () => {
    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter both email and password.');
      return false;
    }
    if (state === 'Sign Up' && !formData.username.trim()) {
      setError('Please enter your name.');
      return false;
    }
    if (!agreed) {
      setError('You must agree to the terms before continuing.');
      return false;
    }
    setError('');
    return true;
  }

  const login = async () => {
    if (!validateForm()) return;

    const response = await fetch('http://localhost:4000/login', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await response.json();
    if (data.success) {
      localStorage.setItem('auth-token', data.token);
      navigate('/');
    } else {
      setError(data.errors || 'Login failed. Please try again.');
    }
  }

  const signup = async () => {
    if (!validateForm()) return;

    const response = await fetch('http://localhost:4000/signup', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await response.json();
    if (data.success) {
      localStorage.setItem('auth-token', data.token);
      navigate('/');
    } else {
      setError(data.errors || 'Signup failed. Please try again.');
    }
  }

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === 'Sign Up' && (
            <input
              name='username'
              value={formData.username}
              onChange={changeHandler}
              type='text'
              placeholder='Your Name'
            />
          )}
          <input
            name='email'
            value={formData.email}
            onChange={changeHandler}
            type='email'
            placeholder='E-mail Address'
          />
          <input
            name='password'
            value={formData.password}
            onChange={changeHandler}
            type='password'
            placeholder='Password'
          />
        </div>

        {error && <p className='loginsignup-error'>{error}</p>}

        <button onClick={() => { state === 'Login' ? login() : signup() }}>
          Continue
        </button>

        {state === 'Sign Up' ? (
          <p className="loginsignup-login">
            Already have an account? <span onClick={() => { setState('Login'); setError('') }}>Login Here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an account? <span onClick={() => { setState('Sign Up'); setError('') }}>Click here</span>
          </p>
        )}

        <div className="loginsignup-agree">
          <input
            type='checkbox'
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <p>By continuing, I agree to the terms of use and privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
