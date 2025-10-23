import React from 'react'
import ImageGalleryItem from './ImageGalleryItem'

const ImageGallery = ({images, handleClik}) => {
  return (
   <ul className='ImageGallery'>
    {images.map((el) => <ImageGalleryItem key={el.id} {...el} handleClik={handleClik}/>)}
   </ul>
  )
}

export default ImageGallery