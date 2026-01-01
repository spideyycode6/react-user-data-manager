import React from 'react'
import { useState } from 'react';
import Card from './componet/Card.jsx'


const App = () => {
  const localdata = JSON.parse(localStorage.getItem("user-All")) || []
  const [user, setUser] = useState('');
  const [userEmail, setuserEmail] = useState("");
  const [userNumber, setuserNumber] = useState('');
  const [userArray, setuserArray] = useState(localdata);




  let formHandling = (e) => {

    e.preventDefault();
    console.log("Form submited");

    const oldUser = [...userArray]

    oldUser.push({
      user,
      userNumber,
      userEmail
    });

    setuserArray(oldUser)

    localStorage.setItem("user-All", JSON.stringify(oldUser));

    setUser('');
    setuserEmail('');
    setuserNumber("");
  }
  let deleteUser = (index) => {
    const deleteUser = [...userArray];
    const comform = confirm("you wnat to delete this")
    if (comform) {
      deleteUser.splice(index, 1);
    }else{
      alert("cancelled")
    }
    setuserArray(deleteUser); 
    localStorage.setItem("user-All", JSON.stringify(deleteUser));

  }

  return (
    <div className='w-full h-screen flex justify-center items-center  '>
      <div className='w-full h-full flex items-center justify-center border-r'>
        <form onSubmit={(e) => {
          formHandling(e);
        }} className=' flex flex-col justify-center items-center gap-3 border p-5  '>
          <input type="text" placeholder='Enter your name' name='name' value={user} onChange={(e) => {
            setUser(e.target.value);
          }} />
          <input type="email" name="email" placeholder='Email' value={userEmail} onChange={(e) => {
            setuserEmail(e.target.value)
          }} required />
          <input type="tel" name="number" placeholder='Enter Phone Number' value={userNumber} onChange={(e) => {
            setuserNumber(e.target.value);
          }} required />
          <button type="submit" className='btn'>submit</button>
        </form>
      </div>
      <div className=' w-full h-full flex justify-center items-center'>
        <div className='w-[600px] h-[400px] flex flex-col gap-2 p-5 rounded-md bg-zinc-950  overflow-y-auto scroll-smooth '>

          {userArray.map(function (e, idx) {
            return <Card onDelete={()=>deleteUser(idx)} key={idx} user={e.user} number={e.userEmail} email={e.userNumber} />
          })}
        </div>
      </div>
    </div>
  )
}

export default App