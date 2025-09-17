import React from 'react'
import "./Aboutme.css"
import Card from './Card'

const Aboutme = () => {

    const data = [
  {
    title: "UX DESIGNER @TechCorp",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, optio labore!"
  },
  {
    title: "UX DESIGNER @PixelWorks",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Voluptatibus, commodi alias."
  },
  {
    title: "UX DESIGNER @DesignHub",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, explicabo nulla hic."
  }
];

  return (
    <section>
        <h3>ABOUT ME</h3>
        <hr className='hr' />
       <div className="cardcon">
         {
            data.map(function(value,index){
                return <Card key={index} title ={value.title} desc ={value.desc} />
            })
        }
       </div>
        <hr className='hrs'/>
       <span>[Yourname] | Product design portfolio | [Month name]</span> 
    </section>
  )
}

export default Aboutme