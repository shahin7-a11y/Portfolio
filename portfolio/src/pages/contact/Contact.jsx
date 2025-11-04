import "../contact/contact.css"
function Contact() {
    return (

        <section className="contact-section" id="contact">
            <div className="contact-container">
                {/* Left Side Info */}
                <div className="contact-info">
                    <h2>Let’s discuss your Project</h2>
                    <p className="subtitle">
                        I'm available for freelance work. Drop me a line if you have a
                        project you think I'd be a good fit for.
                    </p>

                    <div className="info-box">
                        <span className="icon">
                            <i class="bi bi-geo-alt-fill"></i>
                        </span>
                        <div>
                            <p className="label">Address:</p>
                            <p>Kerala,India 676507</p>
                        </div>
                    </div>

                    <div className="info-box">
                        <span className="icon">
                            <i class="bi bi-envelope-fill"></i>                </span>
                        <div>
                            <p className="label">My Email:</p>
                            <p>shahinfawas@mail.com</p>
                        </div>
                    </div>

                    <div className="info-box">
                        <span className="icon">
                            <i class="bi bi-telephone-fill"></i>                                </span>
                        <div>
                            <p className="label">Call Me Now:</p>
                            <p>+91 7902726907</p>
                        </div>
                    </div>
                </div>

                {/* Right Side Form */}
                <div className="contact-form">
                    <p className="subtitle">
                        I'm always open to discussing product design work or partnership
                        opportunities.
                    </p>

                    <form>
                        <input type="text" placeholder="Name*" required />
                        <input type="email" placeholder="Email*" required />
                        <input type="text" placeholder="Location*" required />

                        <div className="two-column">
                            <input type="text" placeholder="Budget*" required />
                            <input type="text" placeholder="Subject*" required />
                        </div>

                        <textarea placeholder="Message*" required></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    )

}
export { Contact }