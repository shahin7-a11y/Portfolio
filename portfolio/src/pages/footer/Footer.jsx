import "../footer/footer.css"

function Footer(params) {
    return(
         <footer class="footer">
    <div class="footer-container">
      
      
      <div class="footer-logo">
        <div class="logo-circle">S</div>
        <span class="logo-text">Shahin</span>
      </div>

    
      <ul class="footer-nav">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Process</a></li>
        <li><a href="#">Portfolio</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <div class="footer-right">
        <p>Copyright © 2025 Picto.</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>Developed with <span class="heart">❤</span> by <strong>Shahin fawas</strong></p>
    </div>

    {/* <a href="#" class="scroll-top"><i class="fa-solid fa-chevron-up"></i></a> */}
  </footer>
    )
    
}
export{Footer}