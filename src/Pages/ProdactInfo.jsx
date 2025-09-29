import Navbar from "../Components/navbar/navbar.jsx";
import Footer from "../Components/footer/footer.jsx";
import ProductCard from "../Components/products/ProductCard.jsx";

function ProdactInfo() {
    return (
        <div>
            <Navbar/>
            <div className="container p-10">
                <ProductCard/>
            </div>

            <Footer/>
        </div>
    );
}

export default ProdactInfo;