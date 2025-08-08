//Basic Component Syntax

import React from 'react';

function MyComponent() {
  return (
    <div>
      <h1>Hello, React!</h1>
    </div>
  );
}

export default MyComponent;

//Or Rather using arrow function

const MysComponent = () => (
  <div>Hello</div>
);

//JSX Syntax

const name = "Parth";
const element = <h1>Hello, {name}!</h1>;

// Common JSX rules:
// Only one root element.

// Use className instead of class.

// htmlFor instead of for.

//Props 

function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

<Welcome name="Alice" />

//OR Destructuring :--

function Welcomeback({ name }) {
  return <h1>Hello, {name}</h1>;
}

//Or arrow function 

const Welcomeagain = ({name}) => (
  <h1>Hello, {name} </h1>
);

//State {useState} Hook 

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

// useEffect (Lifecycle)

import {useEffect} from 'react';

useEffect(()=> {
   console.log('Component mounted');

  return()=>{
    console.log('Component Unmounted')
  };

},[]);