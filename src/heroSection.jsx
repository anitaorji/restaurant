function heroSection() {
  return (
    <section className="hero-slider">
        <div className="swiper">
            
            <div className="swiper-wrapper">

                {/* Slide 1 */}
                <div className="swiper-slide slide" style="background-image: url('Assets/hero-dish1.webp');">
                    <div className="slide-content">
                        <h1>Experience the delightful taste of Africa</h1>
                        <p>A celebration of culture in every plate</p>
                    </div>
                </div>

                {/* <!--Slide 2--> */}
                <div className="swiper-slide slide" style = "background-image: url('Assets/hero-dish2.webp');">
                    <div className="slide-content">
                        <h1>Make every meal special</h1>
                        <p>Where Afro-fusion meets fine dining</p>
                    </div>
                </div>

                {/* <!--Slide 3--> */}
                <div className="swiper-slide slide" style="background-image: url('Assets/hero-dish3.jpg');">
                    <div className="slide-content">
                        <h1>Taste the difference!</h1>
                        <p>From fire to flavour</p>
                        <div className = "cta-buttons">
                            <a href="#reservation" class="btn">Book Now</a>
                            <a href="#menu" class="btn">Explore Menu</a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </section>
    );
}
export default heroSection;