import "./App.scss"
import Navbar from "./Components/navbar/navbar.jsx";
import Footer from "./Components/footer/footer.jsx";
import ProductsList from "./Components/products/ProductsList.jsx";


function App() {

    return (
        <div className="bg-blue-50">
            <Navbar/>
            <ProductsList/>
            <Footer/>
        </div>
    )
}

export default App
