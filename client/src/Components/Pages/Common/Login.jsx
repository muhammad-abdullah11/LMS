import axios from 'axios'
import React, { useState, useContext, useEffect } from 'react'
import { FaUser, FaLock } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { authContext } from '../../Contexts/AuthContext'
import { Toaster, toast } from 'react-hot-toast'

function Login() {

    const [email, setemail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const { user, setUser, loading } = useContext(authContext)

    useEffect(() => {
        if (!loading && user) {
            navigate("/", { replace: true })
        }
    }, [user, loading, navigate])

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const userFrom = {
                email, password
            }
            const res = await axios.post("/api/v1/auth/user/login", userFrom, { headers: { contentType: "application/json" } })
            toast.success(res.data.message)
            const user = res.data.user

            // Update localStorage
            localStorage.setItem("token", res.data.token)
            localStorage.setItem("role", user.role)
            localStorage.setItem("userId", user._id)

            // Update AuthContext
            setUser(user)

            // Navigate to home (will be routed based on role)
            setTimeout(() => {
                navigate("/")
            }, 2000)
        } catch (error) {
            console.error(error)
            toast.error(error.response?.data?.message || "Login error occurred")
        }

    }

    return (
        <div className='w-full font-[Arial] min-h-screen sm:min-h-[400px] flex items-center justify-center p-4 sm:p-6'>
            <Toaster
                position="top-center"
                reverseOrder={true}
            />
            <div className='bg-[#2b4e84] w-full sm:w-4/5 md:w-3/4 lg:w-3/5 text-white min-h-[320px] sm:h-80 p-4 sm:p-6 lg:p-7 border-2 sm:border-4 border-white shadow-2xl rounded-xl'>
                <div className='flex justify-center flex-col text-center pb-3 sm:pb-4'>
                    <h1 className='font-bold text-[#e1c340] text-xl sm:text-2xl lg:text-3xl underline'>LMS Portal Only For:</h1>
                    <h2 className='font-bold text-lg sm:text-xl lg:text-2xl mt-1'>Regional Campuses (RCs)</h2>
                </div>

                <form onSubmit={onSubmit} method='POST' className='flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-3 lg:gap-1 mt-4 sm:mt-6'>

                    <div className='flex-1'>
                        <label className='font-bold text-sm sm:text-base'>Email</label>
                        <div className='flex items-center bg-white mt-2 rounded-md'>
                            <input
                                className='px-3 sm:px-6 outline-none py-3 sm:py-4 text-zinc-800 w-full text-sm sm:text-base'
                                type='text'
                                name='email'
                                value={email}
                                onChange={(e) => setemail(e.target.value)}
                                placeholder='Email'
                            />
                            <span className='p-2 sm:p-3 text-zinc-500'><FaUser className='w-4 h-4 sm:w-5 sm:h-5' /></span>
                        </div>
                    </div>

                    <div className='flex-1'>
                        <label className='font-bold text-sm sm:text-base'>Password</label>
                        <div className='flex items-center bg-white mt-2 rounded-md'>
                            <input
                                className='px-3 sm:px-6 outline-none py-3 sm:py-4 text-black w-full text-sm sm:text-base'
                                type='password'
                                name='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='Password'
                            />
                            <span className='p-2 sm:p-3 text-zinc-500'><FaLock className='w-4 h-4 sm:w-5 sm:h-5' /></span>
                        </div>
                    </div>

                    <div className='flex items-end lg:mb-1'>
                        <button
                            type='submit'
                            className='w-full lg:w-auto h-[48px] sm:h-[54px] px-6 bg-white text-zinc-500 rounded-md font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base'
                        >
                            LOG IN
                        </button>
                    </div>

                </form>

                <div className='flex flex-col sm:flex-row items-start sm:items-center mt-4 sm:mt-6 font-bold gap-2 sm:gap-3.5 text-sm sm:text-base'>
                    <a className='underline cursor-pointer hover:text-[#e1c340] transition-colors'>Forget your password?</a>

                    <div className='flex items-center gap-2'>
                        <input type='checkbox' value="Remember-user" className='w-4 h-4 cursor-pointer' />
                        <a className='cursor-pointer'>Remember email</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login