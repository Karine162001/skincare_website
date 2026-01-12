import './Reviews.css';
import ph1 from '../../spasalone2024/peoples/mini1.png';
import ph2 from '../../spasalone2024/peoples/mini2.png';
import ph3 from '../../spasalone2024/peoples/mini3.png';
import ph4 from '../../spasalone2024/peoples/mini4.png';



export default function Reviews() {
  const sqr = [
    { img: ph1, name: 'Name', text: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s', },
    { img: ph2, name: 'Name', text: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s', },
    { img: ph3, name: 'Name', text: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s', },
    { img: ph4, name: 'Name', text: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s', },
  ]
  return (
    <div className='box3'>
      <div className="squart">
        <h3>Reviews</h3>

        <div className="child">
          {
            sqr.map((elem, index) => {
              return (
                <div className="squart1" key={index}>
                  <img src={elem.img} alt="" />
                  <h4>{elem.name}</h4>
                  <div className="text1">
                    <p>{elem.text}</p>
                  </div>
                </div>
              )
            })
          }
        </div>

      </div>
    </div>
  )
}
