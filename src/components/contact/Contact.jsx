import React from "react"
import "./contact.css"
const Contact = () =>{
    return(
        <div className="contact">
            <div className="contact-us">
                <div className="title">
                    <i className="icon icon-envelope-open-o"></i>
                    <h1>Contact Us</h1>
                </div>
                <p>contact us for more information , and get notified when i publish someting new</p>
            </div>
            <div className="contact-info">
                <div className="left">
                    <form action="" >
                        <div className="row2">
                            <label className="em" htmlFor="email">Email Address</label>
                            <input type="email" required id="email"  placeholder="Email Address"/>
                        </div>
                        <div className="row2">
                            <label htmlFor="area">Your Message</label>
                            <textarea id="area" name="" required placeholder="Message" /> 
                         </div>
                        <button className="sub">submit</button>
                    </form>
                </div>
                <div className="right">
                    <img src="./O9IY1C0.jpg" alt="" />
                </div>
            </div>
        </div>
    )
}
export default Contact;