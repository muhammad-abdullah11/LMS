import { useState,useEffect } from 'react'
import { io } from 'socket.io-client';
import axios from 'axios'

function AllUsers() {
  
  const socket = io('http://localhost:5000'); // Backend URL
  const [users, setusers] = useState(null)
  
const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    socket.on('online_users', (users) => {
      setOnlineUsers(users);
    });

    // Example: send your username when app loads
    socket.emit('user_online', 'John');

    return () => {
      socket.disconnect();
    };
  }, []);

  console.error(onlineUsers)
  const fetchAllUsers = async ()=>{

    try{
      const res = await axios.get("/api/v1/user/get-all--users")
      setusers(res.data.users)
    }catch(error){
      console.error(error)
    }
  }

  useEffect(() => {
    fetchAllUsers()
  }, [])
  
  return (
    <div className='border rounded-md'>
        <div className='bg-[#e8f0fb] h-10 flex items-center px-4 font-bold border-b'>
        <h3 className='text-lg'>All Users</h3>
      </div>
      <div className='flex items-center justify-center'>
      <h3 className='px-3 py-2 text-md '>{users?.length} All Users</h3>
      </div>
      <h3 className='px-3 py-2 text-md border-b'> Faculty🔴 Student🟢</h3>
    <section>
      {users?.map((user,i)=>(
        <div key={i} className='flex items-center p-3 text-md border-b border-zinc-700 gap-1.5'>
            <img src={user?.profilePic} alt={user.fullName} className={` rounded-full p-0.5 size-6 ${user.role =="student"? "bg-green-600":"bg-red-600"}`}/>
            <h3>{user.fullName}</h3>
        </div>
      ))}
      </section> 
    </div>
  )
}

export default AllUsers
