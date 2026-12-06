import React, { useEffect, useState } from "react"
import "./main.css"
import axios from "axios";

// const myProjects = [
// {projectTitle:"react project",categury:"react", imgPath:"./O9IY1C0.jpg"},
// {projectTitle:"css project",categury:"css", imgPath:"./Adel.png"}
// ];


const Main = () =>{
    const [project,setProject] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    useEffect(()=>{
        axios.get("./data.json").then(res=>{
            setProject(res.data.projects);
            setFilteredProjects(res.data.projects);
        })
    },[]);
    const projects = filteredProjects.map((item) =>{
                    return(
                <div key={item.imgPath} className="box">
                    <img src={item.imgPath} alt="" />
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                    <div className="icons">
                        <span className="icon icon-link"></span>
                        <span className="icon icon-github"></span>
                        <span className="icon" >
                            <span>more</span>
                            <span className="icon-long-arrow-right" ></span>
                        </span>
                    </div>
                </div>
                )
                })
    // const [arr,setArr] = useState(myProjects);
    const [currentActive,setCurrentActive] = useState("all")
    return(
        <div className="main flex">
            <div className="mainLeft ">
                <ul>
                    <li><button onClick={()=>{
                        setCurrentActive("all");
                        setFilteredProjects(project)
                        }} className={currentActive === "all" ? "active" : null}>All Projects</button></li>
                    <li><button onClick={()=>{
                        setCurrentActive("css");
                        const newArr = project.filter((item)=>{
                            return item.categurey === "Html"
                        })
                        setFilteredProjects(newArr);
                        }} className={currentActive === "css" ? "active" : null}>Html & Css</button></li>
                    <li><button onClick={()=>{setCurrentActive("js")}} className={currentActive === "js" ? "active" : null}>javaScript</button></li>
                    <li><button onClick={()=>{setCurrentActive("react")}} className={currentActive === "react" ? "active" : null}>React & mui</button></li>
                    <li><button onClick={()=>{setCurrentActive("node")}} className={currentActive === "node" ? "active" : null}>Node & Express</button></li>
                    
                </ul>
            </div>

            <div className="mainRight  flex">
              
              {projects}
                {/* <div className="box">
                    <img src="./Adel.png" alt="" />
                    <h2>landing page 2</h2>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id voluptatem cum corrupti.</p>
                    <div className="icons">
                        <span className="icon icon-link"></span>
                        <span className="icon icon-github"></span>
                         <span className="icon" >
                            <span>more</span>
                            <span className="icon-long-arrow-right" ></span>
                        </span>                    </div>
                </div>
                <div className="box">
                    <img src="./landing.png" alt="" />
                    <h2>landing page 2</h2>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id voluptatem cum corrupti.</p>
                    <div className="icons">
                        <span className="icon icon-link"></span>
                        <span className="icon icon-github"></span>
                        <span className="icon" >
                            <span>more</span>
                            <span className="icon-long-arrow-right" ></span>
                        </span>                    </div>
                </div>
                <div className="box">
                    <img src="./p2.png" alt="" />
                    <h2>landing page 2</h2>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id voluptatem cum corrupti.</p>
                    <div className="icons">
                        <span className="icon icon-link"></span>
                        <span className="icon icon-github"></span>
                        <span className="icon" >
                            <span>more</span>
                            <span className="icon-long-arrow-right" ></span>
                        </span>                    </div>
                </div>
                <div className="box">
                    <img src="./O9IY1C0.jpg" alt="" />
                    <h2>landing page 2</h2>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id voluptatem cum corrupti.</p>
                    <div className="icons">
                        <span className="icon icon-link"></span>
                        <span className="icon icon-github"></span>
                        <span className="icon" >
                            <span>more</span>
                            <span className="icon-long-arrow-right" ></span>
                        </span>                    </div>
                </div>  */}
                
            </div>
           
        </div>
    )
}
export default Main;