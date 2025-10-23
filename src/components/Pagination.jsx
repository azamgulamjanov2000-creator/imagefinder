import React from 'react'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";


const Pagination = ({currentPage, handleChangePage}) => {
  return (
    <div className="pagination">
        <button onClick={() => handleChangePage("left")}>
            <MdKeyboardArrowLeft size={25}/>
        </button >
        <span>{currentPage}</span>
        <button onClick={() => handleChangePage("right")}>
            <MdKeyboardArrowRight size={25}/>

        </button>
        </div>
  )
}

export default Pagination