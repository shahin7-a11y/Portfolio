import { useState } from "react";
import { Navbar } from "../../components/Navbar/Navbar";
import { About } from "../about/About"
import { Contact } from "../contact/Contact";
import "../Home/home.css";
import { Portfolio } from "../portfolio/Portfolio";
import { Service } from "../service/Service";
import { Process } from "../Process/Process";
import { Footer } from "../footer/Footer";
import { Project1 } from "../../components/project1/Project1";

function Homepage() {

     const [viewdiv,setviewdiv]=useState("")
     console.log(viewdiv,"setttttttttttttttttttttttttt")
    return (
       

            <div className="home-big-container" id="home">
                <div style={{width:'100%'}}>
                    <Navbar setviewdiv={setviewdiv}/>
                </div>

                {/* Home Section */}
                <div className="home-container">
                    <div className="home-container-1">
                        <div className="home-container-1-name">
                            <h1>
                                Hello, I’m <br />
                                Shahin Fawas
                            </h1>
                            <p>
                                I'm a Freelance Fullstack web Developer based in india,
                                <br />
                                uae. I strives to build immersive and beautiful web applications
                                <br />
                                through carefully crafted code and user-centric design.
                            </p>
                            <button type="button">Say Hello!</button>
                        </div>
                    </div>
                    <div className="home-container-2">
                        <div className="home-container-profile-img"></div>
                        
                    </div>
                </div><br />

                <div className="home-about-section">
                    <About/>
                </div><br />
                <div style={{width:"100%",display:"flex",justifyContent:"center"}}>
                    <Process/>
                </div><br />
                <div style={{width:"100%",display:"flex",justifyContent:"center"}}>
                    <Portfolio setviewdiv={setviewdiv}/>
                </div><br />
                <div style={{width:"100%",display:"flex",justifyContent:"center"}}>
                    <Service/>
                </div><br />
                  <div style={{width:"100%",display:"flex",justifyContent:"center"}}>
                    <Contact/>
                  </div><br />
                  <div style={{width:"100%",height:"10%"}}>
                    <Footer/>
                  </div>
                  {viewdiv=="project1"?<Project1/>:""}
               
            </div>

    );
}

export { Homepage };
