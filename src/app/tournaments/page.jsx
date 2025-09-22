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
        <div>
            <h2 className='text-2xl font-bold'>Tournaments</h2>
            {/* {tournaments.map((item) => (
                <div key={item.id}>
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                </div>
            ))} */}
        </div>
    )
}

export default Tournaments