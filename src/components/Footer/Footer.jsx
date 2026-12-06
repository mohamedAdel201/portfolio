import React from "react"
import "./footer.css"
const Footer = () =>{
    return(
        <div className="footer flex">
            <ul>
                <li><a href="http://">About</a></li>
                <li><a href="http://">Speaking</a></li>
                <li><a href="http://">Projects</a></li>
                <li><a href="http://">Users</a></li>
            </ul>
            <p className="copywrite">
                @copywrite 2026 all copy reserved
            </p>
              
        </div>
    )
}
export default Footer;