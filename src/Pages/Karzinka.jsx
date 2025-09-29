import Navbar from "../Components/navbar/navbar.jsx";
import Footer from "../Components/footer/footer.jsx";
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeFromCart } from "../store/karzinka";
import { Button } from "antd";

function Karzinka() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.karzinka.value || []);

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
        0
    );

    const handleIncrease = (id, currentQty) => {
        dispatch(updateQuantity({ id, quantity: currentQty + 1 }));
    };

    const handleDecrease = (id, currentQty) => {
        if (currentQty > 1) {
            dispatch(updateQuantity({ id, quantity: currentQty - 1 }));
        }
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    return (
        <div>
            <Navbar/>
            <div className="container mx-auto p-6 min-h-screen">
                <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <p className="text-gray-600">Your cart is empty.</p>
                ) : (
                    <div className="space-y-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center p-4 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <div>
                                        <p className="font-semibold">{item.category}</p>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-gray-600">${item.price}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button onClick={() => handleDecrease(item.id, item.quantity)}>-</Button>
                                    <span>{item.quantity}</span>
                                    <Button  disabled={item.quantity >= item.stock}
                                             onClick={() => handleIncrease(item.id, item.quantity)}>+</Button>
                                </div>

                                <div className="flex items-center gap-4">
                                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                                    <Button danger onClick={() => handleRemove(item.id)}>Remove</Button>
                                </div>
                            </div>
                        ))}

                        <div className="text-right mt-6">
                            <p className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</p>
                            <Button type="primary" className="mt-2">Checkout</Button>
                        </div>
                    </div>
                )}
            </div>
            <Footer/>
        </div>
    );
}

export default Karzinka;
