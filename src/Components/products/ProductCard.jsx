import {useParams} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {toggleTrue} from "../../store/karzinka.jsx";



function ProductCard(props) {
    const dispatch = useDispatch();

    const {value} = useSelector((state) => state.ProductItem);
    const {id} = useParams();
    // eslint-disable-next-line react/prop-types
    const data = id ? value : props?.item;

    return (
        <div className="max-w-sm bg-white rounded-2xl cursor-pointer
        shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">Category: {data?.category}</h3>
                <p className="text-gray-600 text-sm mt-2">Name: {data?.name}</p>
                {id && (
                    <div className="">
                        <p className="text-gray-600 text-sm mt-2">Qoldi: {data?.stock}</p>
                        <div className="flex items-center justify-between mt-4">
                            <span className="text-xl font-bold text-blue-600">Price: ${data?.price}</span>
                            <button
                                disabled={data?.stock === 0}
                                onClick={()=>(dispatch(toggleTrue(data)))}
                                className="text-sm bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>

    );
}

export default ProductCard;