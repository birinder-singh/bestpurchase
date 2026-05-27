import React, { useState } from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = () => {
    if (!email.trim()) {
      setMessage('Please enter a valid email address.');
      return;
    }

    setMessage(`Thanks for subscribing with ${email}!`);
    setEmail('');
  }

  return (
    <div className='newsletter'>
      <h1>Receive Exclusive Offers On Your E-mail</h1>
      <p>Suscribe our newsletter to stay updated</p>
      <div>
        <input
          type="email"
          placeholder='Your E-mail id'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleSubscribe}>Suscribe</button>
      </div>
      {message && <p className='newsletter-message'>{message}</p>}
    </div>
  )
}

export default NewsLetter
