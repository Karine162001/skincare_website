import './Footer.css'
import { PiInstagramLogoDuotone } from "react-icons/pi";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
export default function Footer() {
    const li = [
        'Home', 'About us', 'Product', 'Reviews', 'Blog', 'Contact us'
    ];

    return (
        <footer>
            <div className="foot1">
                <h5>Logo</h5>
                <div className="icons">

                    <p><PiInstagramLogoDuotone /></p>
                    <p><FaSquareFacebook /></p>
                    <p><FaTelegramPlane /></p>

                </div>
                <p className='p_1'>All right resived</p>
            </div>
           
            <ul>
                {
                    li.map((elem, index) => {
                        return (
                            <li key={index}>{elem}</li>
                        )
                    })
                }
            </ul>

                   <div className="foot2">
                <div className="phone">
                    <p className="p_her">
                        <FaPhoneAlt />
                    </p>
                    <div className="phonr1">
                         <p className="p_phon">37477070809</p>
                     <p className="p_phon">37477659871</p>
                    </div>
                </div>
                <p className='p_2'>Design by Karine</p>
            </div>


        </footer>
    )
    
}
