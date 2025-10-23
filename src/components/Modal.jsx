import React, { useState } from 'react'
import Loadr from './Loadr'

const Modal = ({originalURL, closeModal}) => {
  const [isLoaded, setIsLosded] = useState(false)
  return (
 <div className="Overlay">
  <div className="Modal">
     {isLoaded && (
     <button className='modal-oclse' onClick={closeModal}>X</button>
    
     )}
     {!isLoaded && <Loadr/>}        
     <img 
     src={originalURL}
      alt=""
      onLoad={() =>  setIsLosded(true)}
      onError={() =>  setIsLosded(true)} 
      style={{display: isLoaded ? 'block' : 'none'}}
       />
  </div>
</div>
  ) 
}

export default Modal