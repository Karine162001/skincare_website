import './App.css';
import About from './component/about/About';
import Girl from './component/avokado/Girl';
import Up from './component/up/Up';
import Product from './component/product/Product';
import Blog from './component/Blog/Blog';
import Reviews from './component/reviews/Reviews';
import Contact from './component/contactus/Contact.js';
import Footer from './component/footer/Footer.js';
function App() {
  return (
    <div className="App">
        <Up  />
        <Girl  />
        <About  />
        <Product />
        <Blog />
        <Reviews />
        <Contact />
        <Footer />
    </div>
  );
}

export default App;