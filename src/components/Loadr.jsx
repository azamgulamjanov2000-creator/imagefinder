import React from 'react'
import { Comment } from 'react-loader-spinner'
const Loadr = () => {
  return (
    <div className='loader'>
      <Comment
  visible={true}
  height="80"
  width="200"
  ariaLabel="comment-loading"
  wrapperStyle={{}} 
  wrapperClass="comment-wrapper"
  color="#fff"
  backgroundColor="#F4442E"
  />
    </div>
  )
}

export default Loadr 
