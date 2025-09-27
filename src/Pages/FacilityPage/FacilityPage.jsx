import React from "react";
import "./FacilityPage.css";

function FacilityPage() {
  return (
    <div className="facilities-container">
      <h1 className="facilities-heading">Our Facilities</h1>
      <div className="facilities-underline"></div>
      <p className="facilities-intro">
        At <b>Sabari Textiles</b>, we take pride in operating a fully integrated textile production facility that combines tradition with innovation. Our advanced infrastructure ensures superior quality at every stage — from raw material processing to final product packaging. Here’s a glimpse into our world-class facilities:
      </p>

      {/* Facility 1 */}
      <div className="facility-row">
        <div className="facility-image">
          <img src="assests/Dyeing.jpg" alt="Dyeing" />
        </div>
        <div className="facility-text">
          <h2>Dyeing</h2>
          <p>
            Our state-of-the-art dyeing unit ensures vibrant, color-fast fabrics using eco-friendly dyes. We adhere to sustainable dyeing processes that reduce water and energy consumption while maintaining high-quality results.
          </p>
        </div>
      </div>

      {/* Facility 2 */}
      <div className="facility-row reverse">
        <div className="facility-image">
          <img src="assests/Warping.jpg" alt="Warping" />
        </div>
        <div className="facility-text">
          <h2>Warping</h2>
          <p>
            Precision warping forms the foundation of perfect weaving. Our advanced warping machines guarantee uniform tension and flawless preparation of yarns, enabling us to create complex fabric designs with accuracy.
          </p>
        </div>
      </div>

      {/* Facility 3 */}
      <div className="facility-row">
        <div className="facility-image">
          <img src="assests/Weaving.jpg" alt="Weaving" />
        </div>
        <div className="facility-text">
          <h2>Weaving</h2>
          <p>
            Equipped with modern looms, our weaving facility produces a wide variety of fabrics — from classic designs to contemporary weaves. The seamless integration of traditional craftsmanship and modern technology sets us apart.
          </p>
        </div>
      </div>

      <div className="facility-row reverse">
        <div className="facility-image">
          <img src="assests/Wet.jpg" alt="Weaving" />
        </div>
        <div className="facility-text">
          <h2>Wet Processing</h2>
          <p>
            Our wet processing unit enhances the quality and finish of our fabrics. This includes processes like washing, bleaching, and finishing, ensuring that every piece meets our high standards for softness, durability, and appearance.
          </p>
        </div>
      </div>

      {/* Facility 4 */}
      <div className="facility-row">
        <div className="facility-image">
          <img src="Loom2.jpg" alt="Stitching" />
        </div>
        <div className="facility-text">
          <h2>Stitching</h2>
          <p>
            Our skilled artisans and high-speed stitching units ensure precision in every garment and made-up. We prioritize durability, comfort, and aesthetics in every stitch to meet international standards.
          </p>
        </div>
      </div>

      {/* Facility 5 */}
      <div className="facility-row reverse">
        <div className="facility-image">
          <img src="assests/Pack.jpg" alt="Packing" />
        </div>
        <div className="facility-text">
          <h2>Packing</h2>
          <p>
            The final stage of production is handled with utmost care. Our packing unit ensures each product is perfectly finished and securely packed, ready for global delivery while maintaining product integrity and presentation.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FacilityPage;
