import "../about/about.css"
import dp from "../../assets/shahinimg.png"

function About() {
    function projectbutton(){
        window.location.href="#portfolio"
    }
    return (
        
            <div className="profile-card" id="about">
                <div className="profile-card-left">
                    <div className="image-container">
                        <img src={dp} alt="Professional man smiling" />
                    </div>
                    <div className="social-icons">
                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                        <a href="#"><i className="fab fa-instagram"></i></a>
                        <a href="#"><i className="fab fa-linkedin-in"></i></a>
                        <a href="#"><i className="fab fa-behance"></i></a>
                    </div>
                </div>
                <div className="profile-card-right">
                    <h1>I am Professional User<br />Experience Designer</h1>
                    <p>I design and develop services for customers specializing creating stylish, modern websites, web services and online stores. My passion is to design digital user experiences.</p>
                    <p>I design and develop services for customers specializing creating stylish, modern websites, web services.</p>
                    <div className="button-group">
                        <button className="btn primary" onClick={projectbutton}>My Projects</button>
                        <button className="btn secondary">
                            <i className="fas fa-download"></i> Download CV
                        </button>
                    </div>
                </div>
            </div>
        // </div>
    )
}

export { About }