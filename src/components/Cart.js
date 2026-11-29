import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
    const cartItems = useSelector((store) => store.cart.items);
    const dispatch = useDispatch();

    const handleclearCart = () => {
        dispatch(clearCart());
    };

    return (
        <div className="bg-[#F1F5F9] dark:bg-[#0B0B12]">
            <div className="min-h-screen max-w-3xl mx-auto p-4 bg-[#F1F5F9] text-black dark:bg-[#0B0B12] dark:text-white">
                <h1 className="text-xl font-bold mb-4 text-[#075985] dark:text-[#F87171]">
                    Cart ({cartItems.length})
                </h1>
                {cartItems.length === 0 ? (
                    <p className="text-sm">Your cart is empty.</p>
                ) : (
                    <ItemList items={cartItems} showAddButton={false} showRemoveButton={true}/>
                )}
                {cartItems.length > 0 && (
                    <button
                        type="button"
                        className="m-4 rounded-lg bg-[#6D28D9] px-4 py-2 font-semibold text-white transition-all duration-300 hover:bg-[#5B21B6] hover:shadow-[#6D28D9]/40 dark:bg-[#DC2626] dark:hover:bg-[#B91C1C] dark:hover:shadow-[#DC2626]/40"
                        onClick={handleclearCart}
                    >
                        Clear Cart
                    </button>
                )}
            </div>
        </div>
    );
};

export default Cart;