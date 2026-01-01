import React from 'react'
import logo from "../assets/spideycode.jpg";


const Card = (prop) => {
    return (
        <div className='bg-zinc-900 p-2 w-[100%] flex justify-between rounded-md gap-2'>
            <div className="avtar w-[80px] h-[80px] rounded-full">
                <img className='w-full h-full rounded-full' src={logo} alt="" />
            </div>
            <div className="details flex-1 flex flex-col pl-5">
                <h4>{prop.user}</h4>
                <h4>{prop.number}</h4>
                <h4>{prop.email}</h4>
            </div>
            <button onClick={prop.onDelete} className='w-fit h-fit self-center px-2 py-1 rounded-md bg-red-700 text-sm font-semibold border-2 active:scale-95'>Delete</button>
        </div>
    )
}

export default Card