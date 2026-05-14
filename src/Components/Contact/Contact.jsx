import React,{useState} from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import { toast,ToastContainer } from 'react-toastify'

const Contact = () => {
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "4af4046e-61e4-4f26-9443-f8b7c7bd426b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
  
    if (data.success) event.target.reset();

    toast.success('Submitted Successfully')

  };

  return (
    <div className='contact'>
      <ToastContainer/>
      <div className="contact-col">
        <h3>Send Us Message <img src={msg_icon} alt="" /></h3>
        <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
        <ul>
            <li><img src={mail_icon} alt="" />Contact@GreatStack.dev</li>
            <li><img src={phone_icon} alt="" />+1 123-456-7890
            </li>
            <li><img src={location_icon} alt="" />77 Massachusetts Ave, Cambridge
            MA 02139, United States </li>
        </ul>
      </div>
      <div className="contact-col">
        <form action="#" onSubmit={onSubmit}>
            <label htmlFor="">Your Name</label>
            <input type="text" name='name' placeholder='Enter your name' required />
            <label htmlFor="">Phone Number</label>
            <input type="text" name='phone' placeholder='Enter your number' required/>
            <label htmlFor="">Message Here</label>
            <textarea name="message" rows='6' placeholder='Enter your message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit</button>
        </form>
            <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
