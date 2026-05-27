import React from 'react'
import Hero from '../Components/Hero/Hero'
import Popular from '../Components/Popular/Popular'
import Offers from '../Components/Offers/Offers'
import NewCollections from '../Components/NewCollections/NewCollections'
import NewsLetter from '../Components/NewsLetter/NewsLetter'

const shop = () => {
  return (
    <div>
      <div id="company">
        <Hero/>
      </div>

      <div id="products">
        <Popular/>
        <NewCollections/>
      </div>

      <div id="offers">
        <Offers/>
      </div>

      <div id="contact">
        <NewsLetter/>
      </div>
    </div>
  )
}

export default shop
