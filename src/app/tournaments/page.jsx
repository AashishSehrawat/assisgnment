'use client'
import { useState, useEffect } from 'react';

const Tournaments = () => {
    const [tournaments, setTournaments] = useState([])

    const getData = async () => {
        const response = await fetch('https://lichess.org/api/tournament');
        const data = await response.json();
        console.log(data)
        console.log(data.started);
        setTournaments(data.started)
    }
    useEffect(() => {
        getData()
    }, [])

    return (
        <div className='flex flex-col gap-4'>
            <h2 className='text-2xl font-bold'>Tournaments</h2>
            {tournaments.map((item) => (
                <div key={item.id} className='w-[500px] rounded-lg shadow-lg'>
                    <h2>Full Name: {item.fullName}</h2>
                    <p>Total Players: {item.nbPlayers}</p>
                    <p>Starts At: {item.startsAt}</p>
                </div>
            ))}
        </div>
    )
}

export default Tournaments