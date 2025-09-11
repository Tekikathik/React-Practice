import React from 'react';
// import Usestate from './Usestate';
import './App.css'
import Header from './Header';
import Biodata from './Biodata';
import Technologies from './Technologies';
import Form from './Form';
import Card from './card';
import image from './assets/react.svg'
import Usestate from './Usestate';

export default function App() {
  const myCards=[
      {
        "image":image,
        "price":200,
        "Brand":"reactbrand"
      },
      {
        "image":image,
        "price":300,
        "Brand":"viteBrand"
      },
      {
        "image":image,
        "price":2000,
        "Brand":"peter-England"
      },
      {
        "image":image,
        "price":1800,
        "Brand":"rare-rabbit"
      },
      {
        "image":image,
        "price":20000,
        "Brand":"allen-solly"
      }
  ]
  // return
  return(
    <Usestate/>
  );

}

