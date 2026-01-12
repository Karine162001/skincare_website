import './About.css';
import img from '../../spasalone2024/all/slidEffect.png';

export default function About() {
    let arr = new Array(5).fill(img);
    const text1 = 'Skin care is important for everyone';
    const text2 = 'Skin care is a part of the treatment of wound healing, radiation therapy andsome medications. Skin care or skincare is a range of practices that support skin integrity, enhance its appearance, andrelieve skin conditions.'    ;
    const text3 = 'They can include nutrition, avoidanceof excessive sun exposure and appropriate use of emollients. Skin care is a routine daily procedure in many settings, such as skin that is either too dry or too moist, and prevention of dermatitsand prevention of skin injuries.';

  return (
    <div className='about'>
        <section>
            <h3>About us</h3>
            <div className="randomImg">
                {
                    arr.map((elem, index) => ( <div className='item' style={{background : `url(${elem})`, backgroundPosition : `${index * 25}% 0%`, transform: `translateY(${index % 2 === 0 ? '-20px' : '20px'})` }} key={index}></div> ))                                    
                }
            </div>
            <div className="info">
                <p>{text1}</p>
                <span>{text2}</span>
                <span>{text3}</span>
            </div>
        </section>        
    </div>
  )
}