"use client"
import axios from 'axios';
import React, { useState } from 'react'
import ColorPicker from 'react-pick-color';



export default function AddColor() {

  let saveForm = (e) => {
    e.preventDefault()
    let formObj = new FormData(e.target)
    formObj.append("colorCode", color)

    axios.post(`${import.meta.env.VITE_API_URL}color/add`, formObj)
      .then((ress) => {
        console.log(ress)
        console.log("api hits ")
      })
      .catch((error) => {
        console.error(error)
      })
  }
  const [color, setColor] = useState('#fff');

  console.log(color)

  return (
    <div>
      <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] h-[500px] overflow-y-hidden  '>
        <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
          <h1 className='text-[21px] font-bold  '  >
            Add Colors
          </h1>
        </div>
        <form onSubmit={saveForm} action="">
          <div className='mx-5 my-3 '>
            <h1 className='text-xl font-bold'>
              Color name
            </h1>
            <div class="w-full my-2">
              <input type="text" name='colorName' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='enter color name ' required />
            </div>
            <div className='mb-5'>
              <h1 className='text-[18px] font-bold'>
                Color Picker
              </h1>
              <ColorPicker color={color} onChange={color => setColor(color.hex)} />
            </div>
            <div className='' >
              <h1 className='font-bold '>
                Order
              </h1>
              <div class="w-full my-5">
                <input type="text" name='order' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='enter color name ' required />
              </div>
            </div>
            <button type="submit" class="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}
