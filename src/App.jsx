import React from 'react'
import { useState } from 'react';
import Card from './componet/Card.jsx'


const App = () => {

  const [user, setUser] = useState('');
  const [userEmail, setuserEmail] = useState("");
  const [userNumber, setuserNumber] = useState('');
  const [userArray, setuserArray] = useState([]);




  let formHandling = (e) => {
    e.preventDefault();
    console.log("Form submited");
    setuserArray([...userArray])
    userArray.push({
      id: user,
      number: userNumber,
      email: userEmail
    });
    console.log(userArray);
    setuserArray(userArray);
    setUser('');
    setuserEmail('');
    setuserNumber("");
  }
  return (
    <div className='w-full h-screen flex  justify-center items-center  '>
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
        <div className='w-[500px] h-[400px] flex flex-col gap-2 p-5 rounded-md bg-zinc-950  overflow-y-auto scroll-smooth '>

          {userArray.map(function (e, idx) {
            return <Card key={idx} user={e.id} number={e.email} email={e.number} />
          })}
        </div>
      </div>
    </div>
  )
}

export default App