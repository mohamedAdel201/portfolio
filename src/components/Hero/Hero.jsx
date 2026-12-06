import React from "react"

import "./hero.css"
const Hero = () =>{
    return(
        <section className="hero flex">
             <div className="left-section ">
                    <div className="parent-avatar  flex">
                       <img className="avatar" src="./public/Adel.png" alt="" />
                        <div className="icon-verified"></div>
                    </div>
                    <h2 className="title">Lorem ipsum dolor sit amet consectetur adipisicing .</h2>
                    <p className="subtitle">Lorem ipsum dolor sit amet consectetur 
                        adipisicing elit. Repudiandae, dolorem! Asperiores 
                        maxime quia veritatis hic voluptate nesciunt quibusdam recusandae?</p>
                    <div className="icons flex">
                        <div className="icon icon-twitter"></div>
                        <div className="icon icon-instagram"></div>
                        <div className="icon icon-linkedin-square"></div>
                        <div className="icon icon-github"></div>
                    </div>
               </div>
               <div className="right-section animation border">
                  Right  {/* <img src="./public/Adel.png" alt="" /> */}
               </div>
            </section>
    )
}
export default Hero;