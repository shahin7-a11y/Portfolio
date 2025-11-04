
import "../Process/process.css"
function Process() {
    return(
     <div class="container"  id="process">
        <div class="left-section">
            <h1 class="main-heading">Work Process</h1>
            <p class="description">
                Driven by design and powered by code, I create digital interfaces that feel intuitive and perform seamlessly. Every layout, animation, and component is crafted with intention — merging usability with visual clarity.
            </p>
            <p class="description">
                I blend clean design with efficient code to build engaging, user-friendly web experiences that stand out.
            </p>
        </div>
        <div class="right-section">
            <div class="card">
                <div class="icon-placeholder">
                    <i class="bi bi-journal-text" ></i>
                    </div>
                <h3>1. Research</h3>
                <p>Design meets function in every pixel, blending clarity with intuitive motion.</p>
            </div>
            <div class="card">
                <div class="icon-placeholder">
                    <i class="bi bi-graph-up"  ></i>
                    </div>
                <h3>2. Analyze</h3>
                <p>Crafting clean, thoughtful interfaces where form and function merge seamlessly into intuitive clarity.</p>
            </div>
            <div class="card">
                <div class="icon-placeholder">
                    <i class="bi bi-pencil-fill"  ></i>
                    </div>
                <h3>3. Design</h3>
                <p>A description for the third card.</p>
            </div>
            <div class="card">
                <div class="icon-placeholder">
                    <i class="bi bi-rocket-takeoff-fill" ></i>
                    </div>
                <h3>4. Launch</h3>
                <p>A description for the fourth card.</p>
            </div>
        </div>
    </div>
    )
}
export{Process}