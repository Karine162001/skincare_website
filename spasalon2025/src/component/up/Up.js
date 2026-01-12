import './Up.css';

export default function Up() {
    const li = ['Home', 'About us', 'Product', 'Reviews', 'Blog', 'Contact us'];

  return (
    <div className='up'>
        <section>
            <p>Logo</p>
            <ul>
                {
                    li.map((elem, index) => {
                        return (
                            <li key={index}>{elem}</li>
                        )
                    })
                }
            </ul>
        </section>
    </div>
  )
}