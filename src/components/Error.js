import React from 'react'
import { useRouteError } from 'react-router-dom'

const Error = () => {
    const errorBoundary=useRouteError();
    console.log(errorBoundary);
    
  return (
    <div>
      <h1>OOPS we did not found anything.</h1>
      <h2>{errorBoundary?.status} : {errorBoundary?.statusText}</h2>
    </div>
  )
}

export default Error
