'use client'
import React, { useState } from 'react'

const Profile = () => {
    const [username, setUsername] = useState('')
    const [visible, setVisible] = useState(false)
    const [data, setData] = useState({})

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(username);

        const response = await fetch(`http://lichess.org/api/user/${username}`)
        console.log(response)
        const data = await response.json()
        console.log(data);
        setData(data)
        setVisible(true)
    }
    return (
        <div className='flex flex-col items-center justify-center h-screen'>
            <h1 className='text-4xl font-bold mb-8'>Get your profile Info</h1>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4 w-[300px]'>
                <input
                    className='p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="text"
                    placeholder='Enter your Lichess.org username'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <button className='bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600'>Submit</button>
            </form>
            <div className='flex flex-col gap-4 w-[300px] mt-8'>
                {visible && (
                    <div className='flex flex-col gap-4 w-[300px]'>
                        <h2 className='text-xl flex justify-between'>
                            <span className='font-bold'>Username:</span> {username}
                        </h2>
                        <p className='flex justify-between'>
                            <span className='font-bold'>Bio:</span> {data.title}
                        </p>
                        <p className='flex justify-between'>
                            <span className='font-bold'>Games Played:</span> {data.count?.all}
                        </p>
                        <p className=''>
                            <div className='font-bold'>Rating</div> 
                            <div className='flex justify-between'><span>Bullet: </span> {data.perfs?.bullet?.rating}</div>
                            <div className='flex justify-between'><span>Blitz: </span> {data.perfs?.blitz?.rating}</div>
                            <div className='flex justify-between'><span>Classic: </span> {data.perfs?.classical?.rating}</div>
                        </p>
                        {
                            data.image && (
                                <img src={data.image} alt="" />
                            )
                        }
                    </div>
                )}

            </div>
        </div>
    )
}

export default Profile