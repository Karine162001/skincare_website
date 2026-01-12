import './Contact.css'

export default function Contact() {
  return (
    <div className='box5'>
      <div className="contactus1">
        <h4>Contact Us</h4>
        <div className="contactus2">
          <div className="map">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.0792872081!2d44.36054852701226!3d40.17873824241727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4041d7eb5d3d12b5%3A0x8b9f8b64b7c6b0f2!2sYerevan!5e0!3m2!1sen!2sam!4v1694431473093" frameborder="0" title="Yandex Map" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
          <div className="map2">
            <form className="contact-form">
          <input type="text" placeholder="Full name" />
          <input type="email" placeholder="E-mail" />
          <input type="tel" placeholder="Phone" />
          <textarea placeholder="Message" />
          <button type="submit">Send</button>
        </form>
          </div>
        </div>
      </div>
    </div>
  )
}
