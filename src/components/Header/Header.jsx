import React, { useState } from "react"
import "./header.css"
const Header = () =>{
    const [showModel , setShowmodel] = useState(false);
    return(
        <header className=" flex">
            <button className="menueIcon menue icon-th-menu flex" onClick={()=>{
                setShowmodel(true);
            }}></button>
            <div/>
            <nav>
                <ul className="flex">
                    <li><a href="#">About</a></li>
                    <li><a href="#">Articles</a></li>
                    <li><a href="#">Projects</a></li>
                    <li><a href="#">Speaking</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <button className="btn-moon flex">
                <span className="moonIcon icon-moon-o"></span>
                <span className=""></span>
            </button>
            {
                showModel&&(
                <div className="fixed">
                    <ul className="model"onClick={
                        ()=>{
                            setShowmodel(false)
                        }
                    }>
                    {/* <button>x</button> */}
                        <li>
                            <button className="crossIcon icon-close"></button>
                        </li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Articles</a></li>
                        <li><a href="#">Projects</a></li>
                        <li><a href="#">Speaking</a></li>
                        <li><a href="#">Contact</a></li>
                </ul>
                
            </div>
                )
            }
      
        </header>
    )
}
export default Header;