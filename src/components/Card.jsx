import React from 'react'
import "./card.css"
const Card = ({title,desc}) => {
  return (
    <>
     <div className='con'>
        <div className="imgcon">
            Role1
        </div>
        <div className="infocon">
        <h5>{title}</h5>
        <p>{desc}</p>
        </div>
    </div>
    </>
  )
}

export default Card
