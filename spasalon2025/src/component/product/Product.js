import './Product.css';
import i1 from '../../spasalone2024/all/1.png';
import i2 from '../../spasalone2024/all/2.png';
import i3 from '../../spasalone2024/all/3.png';
import i4 from '../../spasalone2024/all/4.png';
import i5 from '../../spasalone2024/all/5.png';
import i6 from '../../spasalone2024/all/6.png';
import i7 from '../../spasalone2024/all/7.png';
import i8 from '../../spasalone2024/all/8.png';

export default function Product() {
  const imagee = [
    {img: i1, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 1},
    {img: i2, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 2},
    {img: i3, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 3},
    {img: i4, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 4},
    {img: i5, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 5},
    {img: i6, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 6},
    {img: i7, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 7},
    {img: i8, name: 'Lorem Ipsum', text: 'lorem ipsum is not siply random text', price: 50, id : 8},
  ]
  return (
    <div className='box'>
      
     <div className="boxik">
        <h3>Product</h3>
          <div className="item">
            {
              imagee.map((elem , index) => {
                return(
                    <div className="items" keys={index}>
                        <div className="item1">
                          <img src={elem.img} alt="" />
                        </div>
                          <div className="item2">
                            <h4>{elem.name}</h4>
                            <p>{elem.text}</p>
                            <p>{elem.price} $</p>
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
