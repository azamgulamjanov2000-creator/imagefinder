import React from 'react'

const ImageGalleryItem = ({webformatURL, tags, handleClik, largeImageURL}) => {
  return (
    <li  onClick={() => handleClik(largeImageURL)} className='ImageGalleryItem'>
    <img 
    className='ImageGalleryItem-image'
     src={webformatURL} alt={tags}/>
     
     </li>
  )
}       

export default ImageGalleryItem