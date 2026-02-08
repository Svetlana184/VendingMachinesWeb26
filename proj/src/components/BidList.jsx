import React, { useEffect, useState } from 'react'

const BidList = () => {
    const [bids, setBids] = useState([]);
   useEffect(()=>{
        fetch('http://localhost:5299/api/maintenances')
            .then((response) => response.json()) 
            .then((json) => {
                setBids(json); 
                console.log(json);
            })
            .catch((error) => console.error('Ошибка:', error));
    }, []);
  return (
    <div
    style={{
        width: '50vw',
        height: '80vh',
        overflow: 'scroll'
    }}>
        <ul style={{
            listStyle: 'none',
            gap: '2vh'
        }}>
            {bids.map((bid)=> (
                <li key={bid.idMaintenance} style={{padding: '20px',
                 backgroundColor: 'rgba(184, 184, 184, 0.5)',
                 marginBottom: '2vh'}}>
                    <p style={{fontStyle: 'italic'}}>Новая</p>
                    <h3>{bid.issuesFound}</h3>
                    <p>{bid.idUser}</p>
                    <p>{bid.workDescription}  </p>
                    <p>{bid.date}</p>
                    <button>Редактировать</button>
                </li>
            ))}
        </ul>
        
    </div>
  )
}

export default BidList