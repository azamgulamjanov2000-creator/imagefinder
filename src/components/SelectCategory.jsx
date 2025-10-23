import React, { useRef, useState } from 'react'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";

    const CATEGORIES = ["backrounds","backgrounds",
"fashion",
"nature",
"science",
"education",
"feelings",
"health",
"people",
"religion",
"places",
"animals",
"industry",
"computer",
"food",
"sports",
"transportation",
"travel",
"buildings",
"business",
"music"]

const SelectCategory = ({ onSubmit }) => {
  const refList = useRef(null)
  const[coordinate,setCoordinate] = useState(false)
  const handleleft = () => {
   refList.current.scrollBy({left: -200,behavior: "smooth"});
  }
    const handleRight = () => {
   refList.current.scrollBy({left: 200, behavior: "smooth"})
    }
    const handleClick = (event) => {
   if (event.target !== event.currentTarget) {
   onSubmit(event.target.textContent);
   }
    }
  return (

    <div className='select-category'>
      <button onClick={handleleft} className='btn'>
        <MdKeyboardArrowLeft size={30} color='#fff' />
      </button>

      <ul onClick={handleClick} ref={refList} className='category-list'>
        {CATEGORIES.map((el) => (
          <li key={el}>
            <button>
              {el}
            </button>
          </li>
        ))}
      </ul>

      <button onClick={handleRight} className='btn'>
        <MdKeyboardArrowRight size={30} />
      </button>
    </div>
  );
};

export default SelectCategory;