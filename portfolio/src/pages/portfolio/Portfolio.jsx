import "../portfolio/portfolio.css";
import project12 from "../../assets/project1.png";
import project2 from "../../assets/project2.png"
function Portfolio({ setviewdiv }) {

  function project1() {
    // <a href="https://shahin7-a11y.github.io/Calculater/"></a>
    window.location.href="https://shahin7-a11y.github.io/Calculater/"
  }
  return (

    <section className="portfolio" id="portfolio">
      <h2>Portfolio</h2>
      <p>
        Here's a selection of my recent work, showcasing my skills in creating
        user-centric and visually appealing interfaces.
      </p>

      <div className="portfolio-container">
        <div className="portfolio-item" >
          <img src={project12} alt="Project 1" />
          <div className="portfolio-info">
            <span>UI-UX DESIGN</span>
            <h3>Product Admin Dashboard</h3>
      <div className="protfoliobuttons">

            <button  className="Codebutton">Code <i class="bi bi-github"></i></button>
                        <button  className="livedemobutton" onClick={()=>{project1()}}>Demo <i class="bi bi-box-arrow-in-right" style={{fontSize:"20px"}}></i></button>
      </div>

          </div>
        </div>

        <div className="portfolio-item" onClick={() => setviewdiv("project2")}>
          <img src={project2} alt="Project 2" />
          <div className="portfolio-info">
            <span>UI-UX DESIGN</span>
            <h3>Product Admin Dashboard</h3>
                <div className="protfoliobuttons">

            <button  className="Codebutton">Code <i class="bi bi-github"></i></button>
                        <button  className="livedemobutton">Demo <i class="bi bi-box-arrow-in-right" style={{fontSize:"20px"}}></i></button>
      </div>
          </div>
        </div>

        <div className="portfolio-item" onClick={() => setviewdiv("project3")}>
          <img src="https://picsum.photos/500/300?random=3" alt="Project 3" />
          <div className="portfolio-info">
            <span>UI-UX DESIGN</span>
            <h3>Product Admin Dashboard</h3>
                <div className="protfoliobuttons">

            <button  className="Codebutton">Code <i class="bi bi-github"></i></button>
                        <button  className="livedemobutton">Demo <i class="bi bi-box-arrow-in-right" style={{fontSize:"20px"}}></i></button>
      </div>
          </div>
          
        </div>
      </div>
    </section>

  );
}

export { Portfolio };
