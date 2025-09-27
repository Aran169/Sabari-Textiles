// ContactPage.jsx
import React from "react";
import "./ContactPage.css";

function ContactPage() {
  return (
    <div className='contact-page-container'>
      <h1 className='contact-heading'>Contact Us</h1>
      <div className='contact-underline'></div>

      <div className='contact-content'>
        {/* Form */}
        <div className='contact-form'>
          <h2>Send Us a Message</h2>
          <div className='contact-underline'></div>
          <form>
            <input type='text' placeholder='Your Name' required />
            <input type='email' placeholder='Your Email' required />
            <input type='text' placeholder='Subject' required />
            <textarea placeholder='Your Message' rows='5' required></textarea>
            <button type='submit'>Submit</button>
          </form>
        </div>

        {/* Contact Details */}
        <div className='contact-details'>
          <h2>Contact Information</h2>
          <div className='contact-underline'></div>
          <p>
            <strong>Address:</strong> 10/195G, Naval Nagar 2nd Cross, Karur,
            Tamil Nadu, India
          </p>
          <p>
            <strong>Phone:</strong> +91 96009 07098 / +91 94422 41239
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href='mailto:info@sabaritextiles.com'>info@sabaritextiles.com</a>
          </p>
          <p>
            <strong>Working Hours:</strong> Mon - Sat, 10:00 AM to 7:00 PM
          </p>
        </div>
      </div>

      {/* Map */}
      <div className='contact-map'>
        <h2>Our Location</h2>
        <div className='contact-underline'></div>
        <iframe
          title='Sabari Textiles Location'
          src='https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d910.3174008131107!2d78.08264726954609!3d10.989034999323321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDU5JzIwLjUiTiA3OMKwMDQnNTkuOSJF!5e1!3m2!1sen!2sin!4v1758949412855!5m2!1sen!2sin'
          width='100%'
          height='400'
          style={{ border: 0 }}
          allowFullScreen=''
          loading='lazy'
          referrerPolicy='no-referrer-when-downgrade'
        ></iframe>
      </div>
    </div>
  );
}

export default ContactPage;
