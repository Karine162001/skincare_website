import './Blog.css';
import p1 from '../../spasalone2024/peoples/woman1.png';
import p2 from '../../spasalone2024/peoples/woman2.png';
import p3 from '../../spasalone2024/peoples/woman3.png';

export default function Blog() {
    const bloc = [
        {img: p1, name: 'Post 1 Headline', text : 'It has roots in a piece of classical Latin literature from 45 BC', data: 'Sat, march 28, 2024', but: 'Read More', id: 4},
        {img: p2, name: 'Post 1 Headline', text : 'It has roots in a piece of classical Latin literature from 45 BC', data: 'Sat, march 28, 2024', but: 'Read More', id: 5},
        {img: p3, name: 'Post 1 Headline', text : 'It has roots in a piece of classical Latin literature from 45 BC', data: 'Sat, march 28, 2024', but: 'Read More', id: 6},
   
    ]
    
  return (
    <div className='box2'>
      <div className="box1">
        <h3>Blog</h3>
        <div className="block">
           {
          bloc.map((elem, index) => {
            return(
              <div className="block1" keys={index}>
                <img src= {elem.img} alt="" />
                <div className="block2">
                  <h4>{elem.name}</h4>
                  <p>{elem.text}</p>
                  <p>{elem.data}</p>
                </div>
                <button>{elem.but}</button>
              </div>
            )
          })
        }
        </div>
       
      </div>
    </div>
  )
}
