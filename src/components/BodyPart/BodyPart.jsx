import { useEffect, useState } from "react";
import { GiTShirt } from "react-icons/gi";
import { FaCouch, FaLeaf, FaIndustry, FaRecycle } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./BodyPart.css";

function BodyPart() {
  const [offerVisible, setOfferVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(".home-offer");
      const sectionTop = section.getBoundingClientRect().top;
      const triggerPoint = window.innerHeight / 1.1;

      if (sectionTop < triggerPoint) {
        setOfferVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // check on load

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      <div className='home-about'>
        <h1 className='home-about-head'>About Us</h1>
        <div className='contact-underline'></div>

        <p className='home-about-para'>
          Founded in 1995 by visionary entrepreneurs{" "}
          <b> Mr. Kumar and Mr. Balan, </b>
          Sabari Textiles has grown into a trusted name in the textile
          manufacturing industry. With a deep-rooted commitment to quality,
          sustainability, and innovation, we specialize in producing high-grade
          garments and made-ups for a wide range of markets.
        </p>
        <p className='home-about-para'>
          At Sabari Textiles, we pride ourselves on blending tradition with
          modernity. Using a variety of natural cotton-based Fibers, we create
          products that not only meet international standards but also reflect
          the rich textile heritage of India. Our manufacturing process is
          fine-tuned to deliver excellence in every thread, ensuring comfort,
          durability, and style.
        </p>
        <Link to='/story' className='home-button'>
          Read More
        </Link>
      </div>

      {/* WHAT WE OFFER */}
      <div className={`home-offer ${offerVisible ? "visible" : ""}`}>
        <h1>What We Offer</h1>
        <div className='contact-underline'></div>

        <div className='offer-grid'>
          <div className='offer-card'>
            <GiTShirt className='offer-icon' />
            <h3>High-grade garments</h3>
          </div>
          <div className='offer-card'>
            <FaCouch className='offer-icon' />
            <h3>Made-ups</h3>
          </div>
          <div className='offer-card'>
            <FaLeaf className='offer-icon' />
            <h3>Natural cotton-based Fibers</h3>
          </div>
          <div className='offer-card'>
            <FaIndustry className='offer-icon' />
            <h3>Custom textile solutions</h3>
          </div>
          <div className='offer-card'>
            <FaRecycle className='offer-icon' />
            <h3>Eco-friendly textile products</h3>
          </div>
        </div>

        <p className='offer-note'>
          We are committed to delivering products that not only meet but exceed
          our customers' expectations, ensuring quality and sustainability at
          every step of the manufacturing process.
        </p>
      </div>

      <div className="gallery-section">
      <div className='gallery-head'>
        <h1>Gallery</h1>
        <div className='contact-underline'></div>
      </div>
      <div className='home-gallery'>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Living Range' />
            <div className='gallery-text'>Living Range</div>
          </Link>
        </div>

        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Kitchen Range' />
            <div className='gallery-text'>Kitchen Range</div>
          </Link>
        </div>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Bedding' />
            <div className='gallery-text'>Bedding</div>
          </Link>
        </div>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Bedding' />
            <div className='gallery-text'>Bedding</div>
          </Link>
        </div>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Bedding' />
            <div className='gallery-text'>Bedding</div>
          </Link>
        </div>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Bedding' />
            <div className='gallery-text'>Bedding</div>
          </Link>
        </div>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Bedding' />
            <div className='gallery-text'>Bedding</div>
          </Link>
        </div>
        <div className='gallery-item'>
          <Link to='/products'>
            <img src='Loom2.jpg' alt='Bedding' />
            <div className='gallery-text'>Bedding</div>
          </Link>
        </div>
      </div>
      <div className='gallery-more-button'>
        <Link to='/products' className='home-button'>
          More About Our Products
        </Link>
      </div>
      </div>

      

      <div className='gallery-head'>
        <h1>Facilities</h1>
        <div className='contact-underline'></div>
      </div>
      <div className='home-facility'>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        <div className='gallery-item'>
          <img src='Loom2.jpg' alt='Bedding' />
          <div className='gallery-text'>Bedding</div>
        </div>
        
      </div>
      <div className='gallery-more-button'>
        <Link to='/facility' className='home-button'>
          More About Facilities
        </Link>
      </div>
    </div>
  );
}

export default BodyPart;
