
import "../service/service.css"
function Service() {
    return (
        <section class="services" id="service">
            <h2>Offered services</h2>
            <p>
                Web design and development have been my bread.
                During that time I've discovered that I can help startups and companies with the following services
            </p>

            <div class="services-container">
                <div class="service-box">
                    <i class="bi bi-gem"></i>
                    <h3>DESIGN</h3>
                    <p>
                        Successful online projects start with good design. It establishes a solid foundation for future
                        development and allows for long term growth
                    </p>
                </div>

                <div class="service-box">
                    <i class="bi bi-code-slash"></i>
                    <h3>DEVELOPMENT</h3>
                    <p>
                        I can code my own designs or even use the customer's design as base.
                        My focus is to generate clean code that's well structured for reliability
                    </p>
                </div>

                <div class="service-box">
                    <i class="bi bi-display"></i>
                    <h3>BASIC SEO</h3>
                    <p>
                        I can setup your project to use basic SEO principles which will push your
                        project to the first page on search engines and save you ads money
                    </p>
                </div>
            </div>
        </section>
    )
}
export { Service }